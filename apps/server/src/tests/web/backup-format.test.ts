import {
  describe,
  expect,
  it,
} from 'vitest';

import { ApiError } from '@/web/api.ts';
import {
  backupDocumentSchema,
  describeBackupVolumeSelections,
  importFileErrorMessage,
} from '@/web/backup-format.ts';

import type {
  Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOne_LargestDocument,
  Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOne_OversizedDocument,
  Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_BadName,
  Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_BadPath,
  Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_WithSelections,
  Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_EmptyDocument,
  Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_ExtraSecretDocument,
  Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_LongKeyDocument,
  Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_OversizedDocument,
  Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_UnknownTopLevel,
  Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_WrongTypeDocument,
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
    volumeBackupMaxMib: 512,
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

  it('accepts a volume backup limit of 1 TiB and rejects a larger one', () => {
    const largestDocument: Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOne_LargestDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        volumeBackupMaxMib: 1048576,
      },
    };
    const oversizedDocument: Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOne_OversizedDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        volumeBackupMaxMib: 1048577,
      },
    };

    expect(backupDocumentSchema.safeParse(largestDocument).success).toBe(true);

    expect(backupDocumentSchema.safeParse(oversizedDocument).success).toBe(false);

    return;
  });

  it('names a refused file and its first problem in plain words', () => {
    const oversizedDocument: Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_OversizedDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        dockerHost: 'must-not-import',
        volumeBackupMaxMib: 1048577,
      },
    };
    const wrongTypeDocument: Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_WrongTypeDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        cleanup: 'yes',
      },
    };
    const unknownTopLevel: Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_UnknownTopLevel = {
      ...validDocument,
      administrator: { password: 'must-not-import' },
    };
    const emptyDocument: Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_EmptyDocument = {
      appVersion: validDocument['appVersion'],
      exportedAt: validDocument['exportedAt'],
      format: validDocument['format'],
      version: validDocument['version'],
    };
    const extraSecretDocument: Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_ExtraSecretDocument = {
      ...validDocument,
      notifications: [{
        events: ['updates-applied'],
        id: 'ntf-0123456789abcdef',
        missingSecrets: [],
        name: 'Phone',
        secrets: {
          password: 'extra',
          token: 'fixture-token',
        },
        service: 'gotify',
        settings: { url: 'https://gotify.example.com' },
      }],
    };

    const longKeyDocument: Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_LongKeyDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        backupVolumes: {
          ['a'.repeat(80)]: ['config'],
        },
      },
    };

    expect(importFileErrorMessage(backupDocumentSchema.safeParse(oversizedDocument).error)).toBe('That file is not a valid Outpost export. First problem: settings.volumeBackupMaxMib is over the 1 TiB limit.');

    expect(importFileErrorMessage(backupDocumentSchema.safeParse(longKeyDocument).error)).toBe(`That file is not a valid Outpost export. First problem: settings.backupVolumes.${'a'.repeat(64)}.0 is not in the format Outpost expects.`);

    expect(importFileErrorMessage(backupDocumentSchema.safeParse(wrongTypeDocument).error)).toBe('That file is not a valid Outpost export. First problem: settings.cleanup should be a boolean.');

    expect(importFileErrorMessage(backupDocumentSchema.safeParse(unknownTopLevel).error)).toBe('That file is not a valid Outpost export. First problem: the file has a field Outpost doesn\'t know, administrator.');

    expect(importFileErrorMessage(backupDocumentSchema.safeParse(emptyDocument).error)).toBe('That file is not a valid Outpost export. First problem: The export does not contain any sections.');

    expect(importFileErrorMessage(backupDocumentSchema.safeParse(extraSecretDocument).error)).toBe('That file is not a valid Outpost export. First problem: The file has an unsupported secret setting (notifications.0.secrets.password).');

    expect(importFileErrorMessage(backupDocumentSchema.safeParse('not an export').error)).toBe('That file is not a valid Outpost export.');

    expect(importFileErrorMessage(new SyntaxError('Unexpected token'))).toBe('That file is not valid JSON.');

    expect(importFileErrorMessage(new ApiError('Sign in again to continue.', 'unauthorized', 401, []))).toBe('Sign in again to continue.');

    expect(importFileErrorMessage(new Error('Cannot read properties of undefined (reading \'map\')'))).toBe('That file is not a valid Outpost export.');

    expect(importFileErrorMessage('thrown text')).toBe('That file is not a valid Outpost export.');

    return;
  });

  it('accepts the Backup volumes setting in the settings section and describes it', () => {
    const withSelections: Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_WithSelections = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        backupVolumes: {
          db: ['/var/lib/postgresql/data'],
          web: [
            '/config',
            '/data',
          ],
        },
      },
    };
    const badPath: Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_BadPath = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        backupVolumes: { web: ['config'] },
      },
    };
    const badName: Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_BadName = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        backupVolumes: { '/web': ['/config'] },
      },
    };

    expect(backupDocumentSchema.safeParse(withSelections).success).toBe(true);

    expect(backupDocumentSchema.safeParse(badPath).success).toBe(false);

    expect(backupDocumentSchema.safeParse(badName).success).toBe(false);

    expect(describeBackupVolumeSelections({
      web: [
        '/config',
        '/data',
      ],
      db: ['/var/lib/postgresql/data'],
    })).toBe('db: /var/lib/postgresql/data; web: /config, /data');

    expect(describeBackupVolumeSelections({})).toBe('None');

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
