import { z } from 'zod';

import { ApiError } from '@/web/api.ts';
import { volumeBackupMaxMibSchema } from '@/web/limits.ts';
import { notificationServices } from '@/web/notification-services.ts';
import {
  containerNamePattern,
  notificationTargetIdPattern,
  registryAddressPattern,
  registryIdPattern,
  sha256HashPattern,
  tokenIdPattern,
  trailingPeriodPattern,
} from '@/web/regex.js';

import type {
  Web_BackupFormat_BackupDocumentSchema,
  Web_BackupFormat_BackupDocumentSchema_Groups,
  Web_BackupFormat_DescribeBackupVolumeSelections_Names,
  Web_BackupFormat_DescribeBackupVolumeSelections_Returns,
  Web_BackupFormat_DescribeBackupVolumeSelections_Selections,
  Web_BackupFormat_FormatLimit_Limit,
  Web_BackupFormat_FormatLimit_Path,
  Web_BackupFormat_FormatLimit_Returns,
  Web_BackupFormat_FormatLimit_UnitIndex,
  Web_BackupFormat_FormatLimit_Units,
  Web_BackupFormat_FormatLimit_Value,
  Web_BackupFormat_ImportFileErrorMessage_CaughtError,
  Web_BackupFormat_ImportFileErrorMessage_General,
  Web_BackupFormat_ImportFileErrorMessage_Issue,
  Web_BackupFormat_ImportFileErrorMessage_Path,
  Web_BackupFormat_ImportFileErrorMessage_Returns,
  Web_BackupFormat_ImportFileErrorMessage_Subject,
  Web_BackupFormat_IssueProblem_Article,
  Web_BackupFormat_IssueProblem_Issue,
  Web_BackupFormat_IssueProblem_Path,
  Web_BackupFormat_IssueProblem_Returns,
  Web_BackupFormat_NotificationSchema_PlainKeys,
  Web_BackupFormat_NotificationSchema_SecretKeys,
  Web_BackupFormat_NotificationSchema_Service,
  Web_BackupFormat_NotificationSchema_Value,
  Web_BackupFormat_ParseBackupDocument_Returns,
  Web_BackupFormat_ParseBackupDocument_Value,
} from '@/types/web/backup-format.d.ts';

/**
 * Backup Format - Event Schema.
 *
 * Enumerates every notification event portable Outpost targets can subscribe to.
 * Unknown or removed event names make the whole import invalid.
 *
 * @since 1.1.0
 */
const eventSchema = z.enum([
  'secrets-removed',
  'sign-in-locked',
  'updates-applied',
  'updates-available',
  'update-failed',
]);

/**
 * Backup Format - Service Schema.
 *
 * Enumerates notification services understood by this console version.
 * Service-specific field validation runs after this closed choice.
 *
 * @since 1.1.0
 */
const serviceSchema = z.enum([
  'apprise',
  'discord',
  'email',
  'gotify',
  'matrix',
  'ntfy',
  'ntfy-reverse-proxy',
  'pushover',
  'slack',
  'telegram',
  'webhook',
]);

/**
 * Backup Format - String Map Schema.
 *
 * Bounds notification field names and values before service refinement.
 * Nested objects and unknown value types are rejected.
 *
 * @since 1.1.0
 */
const stringMapSchema = z.record(z.string().min(1).max(64), z.string().max(4096));

/**
 * Backup Format - Notification Schema.
 *
 * Validates one target with plain settings and secret values kept separate.
 * Required service fields must be present or explicitly marked unavailable.
 *
 * @since 1.1.0
 */
const notificationSchema = z.object({
  events: z.array(eventSchema).min(1).max(5).refine((events) => new Set(events).size === events.length),
  id: z.string().regex(new RegExp(notificationTargetIdPattern, 'u')),
  missingSecrets: z.array(z.string().min(1).max(64)).max(32).refine((keys) => new Set(keys).size === keys.length),
  name: z.string().trim().min(1).max(80),
  secrets: stringMapSchema,
  service: serviceSchema,
  settings: stringMapSchema,
}).strict().superRefine((notification, context) => {
  const service: Web_BackupFormat_NotificationSchema_Service = notificationServices.find((definition) => definition['key'] === notification['service']);

  if (service === undefined) {
    return;
  }

  const plainKeys: Web_BackupFormat_NotificationSchema_PlainKeys = new Set(service['fields'].filter((field) => field['secret'] === false).map((field) => field['key']));
  const secretKeys: Web_BackupFormat_NotificationSchema_SecretKeys = new Set(service['fields'].filter((field) => field['secret']).map((field) => field['key']));

  for (const key of Object.keys(notification['settings'])) {
    if (plainKeys.has(key) === false) {
      context.addIssue({
        code: 'custom',
        message: 'The file has an unsupported non-secret setting.',
        path: [
          'settings',
          key,
        ],
      });
    }
  }

  for (const key of Object.keys(notification['secrets'])) {
    if (secretKeys.has(key) === false) {
      context.addIssue({
        code: 'custom',
        message: 'The file has an unsupported secret setting.',
        path: [
          'secrets',
          key,
        ],
      });
    }
  }

  for (const key of notification['missingSecrets']) {
    if (secretKeys.has(key) === false || Object.hasOwn(notification['secrets'], key) === true) {
      context.addIssue({
        code: 'custom',
        message: 'The file has an invalid missing secret.',
        path: ['missingSecrets'],
      });
    }
  }

  for (const field of service['fields']) {
    if (field['optional'] === true) {
      continue;
    }

    const value: Web_BackupFormat_NotificationSchema_Value = (field['secret'] === true) ? (notification['secrets'][field['key']] ?? '') : (notification['settings'][field['key']] ?? '');
    if (
      value === ''
      && (
        field['secret'] === false
        || notification['missingSecrets'].includes(field['key']) === false
      )
    ) {
      context.addIssue({
        code: 'custom',
        message: 'The file is missing a required notification setting.',
        path: [
          (field['secret'] === true) ? 'secrets' : 'settings',
          field['key'],
        ],
      });
    }
  }

  return;
});

/**
 * Backup Format - Runtime Settings Schema.
 *
 * Mirrors every editable value on the Outpost Settings page.
 * Strict parsing keeps future or misspelled keys from applying silently.
 *
 * @since 1.1.0
 */
const runtimeSettingsSchema = z.object({
  cleanup: z.boolean(),
  healthTimeoutSeconds: z.number().int().positive(),
  labelMode: z.enum([
    'opt-in',
    'opt-out',
  ]),
  monitorOnly: z.boolean(),
  runOnStart: z.boolean(),
  schedule: z.string().trim().min(1),
  settleSeconds: z.number().int().positive(),
  stopTimeoutSeconds: z.number().int().positive(),
  volumeBackupMaxMib: volumeBackupMaxMibSchema,

  // Keep in step with backupVolumeSelections in lib/schema.ts; a file from an older release has no value.
  backupVolumes: z.record(
    z.string().regex(new RegExp(containerNamePattern, 'u')),
    z.array(z.string().trim().min(2).max(4096).startsWith('/').refine((path) => path.split('/').every((segment) => segment !== '.' && segment !== '..'))).max(64),
  ).optional(),
}).strict();

/**
 * Backup Format - Backup Document Schema.
 *
 * Defines the strict browser-side version-one Outpost export contract.
 * Nested sections reject unknown fields before the server sees the file.
 *
 * @since 1.1.0
 */
export const backupDocumentSchema: Web_BackupFormat_BackupDocumentSchema = z.object({
  accessTokens: z.array(z.object({
    createdAt: z.iso.datetime({ offset: true }),
    expiresAt: z.iso.datetime({ offset: true }).nullable(),
    id: z.string().regex(new RegExp(tokenIdPattern, 'u')),
    lastUsedAt: z.iso.datetime({ offset: true }).nullable(),
    name: z.string().trim().min(1).max(80),
    scopes: z.array(z.enum([
      'metrics:read',
      'status:read',
      'updates:run',
    ])).min(1).max(3).refine((scopes) => new Set(scopes).size === scopes.length),
    tokenHash: z.string().regex(new RegExp(sha256HashPattern, 'u')),
  }).strict()).max(1000).optional(),
  appVersion: z.string().min(1).max(64),
  exportedAt: z.iso.datetime({ offset: true }),
  format: z.literal('outpost-export'),
  notifications: z.array(notificationSchema).max(1000).optional(),
  registries: z.array(z.object({
    id: z.string().regex(new RegExp(registryIdPattern, 'u')),
    password: z.string().min(1).max(32768).nullable(),
    registry: z.string().trim().min(1).max(255).regex(new RegExp(registryAddressPattern, 'u')),
    username: z.string().trim().min(1).max(255),
  }).strict()).max(1000).optional(),
  settings: runtimeSettingsSchema.optional(),
  version: z.literal(1),
}).strict().superRefine((document, context) => {
  if (
    document['settings'] === undefined
    && document['registries'] === undefined
    && document['notifications'] === undefined
    && document['accessTokens'] === undefined
  ) {
    context.addIssue({
      code: 'custom',
      message: 'The export does not contain any sections.',
    });
  }

  const groups: Web_BackupFormat_BackupDocumentSchema_Groups = [
    (document['registries'] ?? []).map((registry) => registry['id']),
    (document['registries'] ?? []).map((registry) => registry['registry'].toLocaleLowerCase()),
    (document['notifications'] ?? []).map((notification) => notification['id']),
    (document['notifications'] ?? []).map((notification) => notification['name'].toLocaleLowerCase()),
    (document['accessTokens'] ?? []).map((token) => token['id']),
    (document['accessTokens'] ?? []).map((token) => token['name'].toLocaleLowerCase()),
    (document['accessTokens'] ?? []).map((token) => token['tokenHash']),
  ];

  if (groups.some((values) => new Set(values).size !== values.length) === true) {
    context.addIssue({
      code: 'custom',
      message: 'The export contains duplicate registries, notification targets, or access tokens.',
    });
  }

  return;
});

/**
 * Backup Format - Describe Backup Volume Selections.
 *
 * Writes the Backup volumes setting from an export on one line for the
 * import comparison, container names first, or "None" when nothing is chosen.
 *
 * @param {Web_BackupFormat_DescribeBackupVolumeSelections_Selections} selections - Selections.
 *
 * @returns {Web_BackupFormat_DescribeBackupVolumeSelections_Returns}
 *
 * @since 1.3.0
 */
export const describeBackupVolumeSelections = (selections: Web_BackupFormat_DescribeBackupVolumeSelections_Selections): Web_BackupFormat_DescribeBackupVolumeSelections_Returns => {
  const names: Web_BackupFormat_DescribeBackupVolumeSelections_Names = Object.keys(selections).filter((name) => (selections[name] ?? []).length > 0).sort();

  if (names.length === 0) {
    return 'None';
  }

  return names.map((name) => `${name}: ${(selections[name] ?? []).join(', ')}`).join('; ');
};

/**
 * Backup Format - Parse Backup Document.
 *
 * Parses an untrusted uploaded value into the closed portable format.
 * Validation failures stay in the source step of the wizard.
 *
 * @param {Web_BackupFormat_ParseBackupDocument_Value} value - Value.
 *
 * @returns {Web_BackupFormat_ParseBackupDocument_Returns}
 *
 * @since 1.1.0
 */
export const parseBackupDocument = (value: Web_BackupFormat_ParseBackupDocument_Value): Web_BackupFormat_ParseBackupDocument_Returns => backupDocumentSchema.parse(value);

/**
 * Backup Format - Format Limit.
 *
 * Writes a refused limit the way people read it, turning a mebibyte field's
 * 1048576 into "1 TiB"; other numbers get thousands separators.
 *
 * @param {Web_BackupFormat_FormatLimit_Limit} limit - Limit.
 * @param {Web_BackupFormat_FormatLimit_Path}  path  - Path.
 *
 * @returns {Web_BackupFormat_FormatLimit_Returns}
 *
 * @since 1.3.0
 */
const formatLimit = (limit: Web_BackupFormat_FormatLimit_Limit, path: Web_BackupFormat_FormatLimit_Path): Web_BackupFormat_FormatLimit_Returns => {
  const units: Web_BackupFormat_FormatLimit_Units = [
    'MiB',
    'GiB',
    'TiB',
  ];
  let value: Web_BackupFormat_FormatLimit_Value = Number(limit);
  let unitIndex: Web_BackupFormat_FormatLimit_UnitIndex = 0;

  if (path.endsWith('Mib') === false) {
    return value.toLocaleString('en-US');
  }

  while (
    value >= 1024
    && value % 1024 === 0
    && unitIndex < units.length - 1
  ) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toLocaleString('en-US')} ${units[unitIndex] ?? 'MiB'}`;
};

/**
 * Backup Format - Issue Problem.
 *
 * Words one validator issue as the end of a sentence that starts with the
 * field's path, such as "is over the 1 TiB limit", instead of raw output.
 *
 * @param {Web_BackupFormat_IssueProblem_Issue} issue - Issue.
 * @param {Web_BackupFormat_IssueProblem_Path}  path  - Path.
 *
 * @returns {Web_BackupFormat_IssueProblem_Returns}
 *
 * @since 1.3.0
 */
const issueProblem = (issue: Web_BackupFormat_IssueProblem_Issue, path: Web_BackupFormat_IssueProblem_Path): Web_BackupFormat_IssueProblem_Returns => {
  switch (issue['code']) {
    case 'invalid_type': {
      const article: Web_BackupFormat_IssueProblem_Article = ([
        'array',
        'int',
        'object',
        'undefined',
      ].includes(issue['expected']) === true) ? 'an' : 'a';

      return `should be ${article} ${issue['expected']}`;
    }

    case 'too_big': {
      if (issue['origin'] === 'string') {
        return `is longer than ${formatLimit(issue['maximum'], path)} characters`;
      }

      if (issue['origin'] === 'array' || issue['origin'] === 'set') {
        return `has more than ${formatLimit(issue['maximum'], path)} entries`;
      }

      return `is over the ${formatLimit(issue['maximum'], path)} limit`;
    }

    case 'too_small': {
      if (
        issue['origin'] === 'string'
        || issue['origin'] === 'array'
        || issue['origin'] === 'set'
      ) {
        return (Number(issue['minimum']) <= 1) ? 'is empty' : `needs at least ${formatLimit(issue['minimum'], path)}`;
      }

      return (issue['inclusive'] === false) ? `must be more than ${formatLimit(issue['minimum'], path)}` : `must be at least ${formatLimit(issue['minimum'], path)}`;
    }

    case 'unrecognized_keys': {
      return `has a field Outpost doesn't know, ${(issue['keys'][0] ?? '').slice(0, 64)}`;
    }

    case 'invalid_value': {
      return 'is not one of the values Outpost accepts';
    }

    case 'invalid_format': {
      return 'is not in the format Outpost expects';
    }

    default: {
      return 'has a value Outpost doesn\'t accept';
    }
  }
};

/**
 * Backup Format - Import File Error Message.
 *
 * Turns a failure to read or check a chosen export file into one sentence
 * naming the first problem in plain words; any other error, which may hold
 * internal text, gets the general line. API errors keep their own message.
 *
 * @param {Web_BackupFormat_ImportFileErrorMessage_CaughtError} caughtError - Caught error.
 *
 * @returns {Web_BackupFormat_ImportFileErrorMessage_Returns}
 *
 * @since 1.3.0
 */
export const importFileErrorMessage = (caughtError: Web_BackupFormat_ImportFileErrorMessage_CaughtError): Web_BackupFormat_ImportFileErrorMessage_Returns => {
  const general: Web_BackupFormat_ImportFileErrorMessage_General = 'That file is not a valid Outpost export.';

  if (caughtError instanceof SyntaxError) {
    return 'That file is not valid JSON.';
  }

  if (caughtError instanceof ApiError) {
    return caughtError.message;
  }

  if (!(caughtError instanceof z.ZodError)) {
    return general;
  }

  const issue: Web_BackupFormat_ImportFileErrorMessage_Issue = caughtError['issues'][0];

  if (issue === undefined) {
    return general;
  }

  const path: Web_BackupFormat_ImportFileErrorMessage_Path = issue['path'].map((segment) => String(segment).slice(0, 64)).join('.');

  // Custom issues are written as whole sentences in the schema above.
  if (issue['code'] === 'custom') {
    return (path === '') ? `${general} First problem: ${issue['message']}` : `${general} First problem: ${issue['message'].replace(new RegExp(trailingPeriodPattern, 'u'), '')} (${path}).`;
  }

  if (path === '' && issue['code'] !== 'unrecognized_keys') {
    return general;
  }

  const subject: Web_BackupFormat_ImportFileErrorMessage_Subject = (path === '') ? 'the file' : path;

  return `${general} First problem: ${subject} ${issueProblem(issue, path)}.`;
};
