import {
  describe,
  expect,
  it,
} from 'vitest';

import { backupDocumentSchema } from '@/web/backup-format.ts';

import type {
  Tests_Web_BackupFormatTest_Document,
  Tests_Web_BackupFormatTest_IssuesFor,
  Tests_Web_BackupFormatTest_IssuesFor_Result,
  Tests_Web_BackupFormatTest_Notification,
  Tests_Web_BackupFormatTest_UnknownDocument,
} from '@/types/tests/web/backup-format.test.d.ts';

/**
 * Backup Format - Valid Document.
 *
 * Supplies a minimal version-one export for strict browser-schema tests.
 * Each case derives one invalid document without mutating the fixture.
 *
 * @since 1.1.0
 */
const validDocument: Tests_Web_BackupFormatTest_Document = {
  appVersion: '1.0.4',
  exportedAt: '2026-11-09T12:00:00.000Z',
  format: 'outpost-export',
  settings: {
    cleanup: true,
    healthTimeoutSeconds: 120,
    labelMode: 'opt-out',
    monitorOnly: false,
    runOnStart: false,
    schedule: '0 0 4 * * *',
    settleSeconds: 10,
    stopTimeoutSeconds: 30,
  },
  version: 1,
};

describe('browser backup format', () => {
  it('rejects unknown fields, empty documents, and duplicate identities', () => {
    const unknownTopLevel: Tests_Web_BackupFormatTest_UnknownDocument = {
      ...validDocument,
      administrator: { password: 'must-not-import' },
    };
    const unknownNested: Tests_Web_BackupFormatTest_UnknownDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        dockerHost: 'must-not-import',
      },
    };
    const emptyDocument: Tests_Web_BackupFormatTest_UnknownDocument = {
      appVersion: validDocument['appVersion'],
      exportedAt: validDocument['exportedAt'],
      format: validDocument['format'],
      version: validDocument['version'],
    };
    const duplicateDocument: Tests_Web_BackupFormatTest_UnknownDocument = {
      ...validDocument,
      registries: [
        {
          id: 'reg-1111111111111111',
          password: 'one',
          registry: 'registry.example.net',
          username: 'one',
        },
        {
          id: 'reg-2222222222222222',
          password: 'two',
          registry: 'REGISTRY.EXAMPLE.NET',
          username: 'two',
        },
      ],
    };

    expect(backupDocumentSchema.safeParse(unknownTopLevel).success).toBe(false);

    expect(backupDocumentSchema.safeParse(unknownNested).success).toBe(false);

    expect(backupDocumentSchema.safeParse(emptyDocument).success).toBe(false);

    expect(backupDocumentSchema.safeParse(duplicateDocument).success).toBe(false);

    return;
  });

  it('checks each notification target against its service fields', () => {
    const notification: Tests_Web_BackupFormatTest_Notification = {
      events: ['update-failed'],
      id: 'ntf-0123456789abcdef',
      missingSecrets: [],
      name: 'Gotify alerts',
      secrets: { token: 'fixture-token' },
      service: 'gotify',
      settings: { url: 'https://gotify.example.com' },
    };

    /**
     * Backup Format - Issues For.
     *
     * Parses a document holding one notification target and lists the
     * messages of every problem found.
     *
     * @param {Tests_Web_BackupFormatTest_IssuesFor_Overrides} overrides - Overrides.
     *
     * @returns {Tests_Web_BackupFormatTest_IssuesFor_Returns}
     *
     * @since 1.2.4
     */
    const issuesFor: Tests_Web_BackupFormatTest_IssuesFor = (overrides) => {
      const result: Tests_Web_BackupFormatTest_IssuesFor_Result = backupDocumentSchema.safeParse({
        ...validDocument,
        notifications: [{
          ...notification,
          ...overrides,
        }],
      });

      return (result.success === true) ? [] : result.error.issues.map((issue) => issue.message);
    };

    expect(issuesFor({})).toStrictEqual([]);

    expect(issuesFor({
      missingSecrets: ['token'],
      secrets: {},
    })).toStrictEqual([]);

    expect(issuesFor({
      settings: {
        priority: '5',
        url: 'https://gotify.example.com',
      },
    })).toStrictEqual(['The file has an unsupported non-secret setting.']);

    expect(issuesFor({
      secrets: {
        password: 'extra',
        token: 'fixture-token',
      },
    })).toStrictEqual(['The file has an unsupported secret setting.']);

    expect(issuesFor({
      missingSecrets: [
        'url',
        'token',
      ],
    })).toStrictEqual([
      'The file has an invalid missing secret.',
      'The file has an invalid missing secret.',
    ]);

    expect(issuesFor({
      secrets: {},
      settings: {},
    })).toStrictEqual([
      'The file is missing a required notification setting.',
      'The file is missing a required notification setting.',
    ]);

    return;
  });

  return;
});
