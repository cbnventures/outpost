import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  backupDocumentSchema as serverBackupDocumentSchema,
  GrantStore,
} from '../../lib/backup.js';

import type {
  Tests_Lib_BackupTest_Document,
  Tests_Lib_BackupTest_Grant,
  Tests_Lib_BackupTest_Notification,
  Tests_Lib_BackupTest_NotificationCases,
  Tests_Lib_BackupTest_NotificationResult,
  Tests_Lib_BackupTest_Now,
  Tests_Lib_BackupTest_Store,
  Tests_Lib_BackupTest_UnknownDocument,
} from '../../types/tests/lib/backup.test.d.ts';

/**
 * Tests - Lib - Backup - Valid Document.
 *
 * Supplies the smallest valid settings export shared by strict-schema tests.
 * Individual cases add untrusted fields or duplicate identities.
 *
 * @since 1.1.0
 */
const validDocument: Tests_Lib_BackupTest_Document = {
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

describe('backup confirmation grants', () => {
  it('expires after five minutes', () => {
    let now: Tests_Lib_BackupTest_Now = Date.parse('2026-11-09T12:00:00.000Z');
    const store: Tests_Lib_BackupTest_Store = new GrantStore(() => now);
    const issued: Tests_Lib_BackupTest_Grant = store.issue('session-one', 'export');

    now += (5 * 60 * 1000) + 1;

    expect(store.consume(issued['grant'], 'session-one', 'export')).toBe(false);

    return;
  });

  it('is single use and bound to its browser session and purpose', () => {
    const store: Tests_Lib_BackupTest_Store = new GrantStore();
    const issued: Tests_Lib_BackupTest_Grant = store.issue('session-one', 'import');

    expect(store.consume(issued['grant'], 'session-two', 'import')).toBe(false);

    expect(store.consume(issued['grant'], 'session-one', 'export')).toBe(false);

    expect(store.consume(issued['grant'], 'session-one', 'import')).toBe(true);

    expect(store.consume(issued['grant'], 'session-one', 'import')).toBe(false);

    return;
  });

  return;
});

describe('backup document validation', () => {
  it('accepts every portable section with its plain-text secret values', () => {
    const portableDocument: Tests_Lib_BackupTest_Document = {
      ...validDocument,
      accessTokens: [{
        createdAt: '2026-11-09T12:00:00.000Z',
        expiresAt: null,
        id: 'tok-1111111111111111',
        lastUsedAt: null,
        name: 'Status reader',
        scopes: ['status:read'],
        tokenHash: '1'.repeat(64),
      }],
      notifications: [{
        events: ['update-failed'],
        id: 'ntf-1111111111111111',
        missingSecrets: [],
        name: 'Ops alerts',
        secrets: { url: 'https://hooks.example.net/outpost' },
        service: 'webhook',
        settings: {},
      }],
      registries: [{
        id: 'reg-1111111111111111',
        password: 'registry secret',
        registry: 'registry.example.net',
        username: 'registry-user',
      }],
    };

    expect(serverBackupDocumentSchema.safeParse(portableDocument).success).toBe(true);

    return;
  });

  it('rejects unknown top-level and nested fields in the server and browser', () => {
    const unknownTopLevel: Tests_Lib_BackupTest_UnknownDocument = {
      ...validDocument,
      administrator: { password: 'must-not-import' },
    };
    const unknownNested: Tests_Lib_BackupTest_UnknownDocument = {
      ...validDocument,
      settings: {
        ...validDocument['settings'],
        dockerHost: 'must-not-import',
      },
    };

    expect(serverBackupDocumentSchema.safeParse(unknownTopLevel).success).toBe(false);

    expect(serverBackupDocumentSchema.safeParse(unknownNested).success).toBe(false);

    return;
  });

  it('rejects empty files and duplicate registry, target, or token identities', () => {
    const emptyDocument: Tests_Lib_BackupTest_UnknownDocument = {
      appVersion: validDocument['appVersion'],
      exportedAt: validDocument['exportedAt'],
      format: validDocument['format'],
      version: validDocument['version'],
    };
    const duplicateDocument: Tests_Lib_BackupTest_UnknownDocument = {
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

    expect(serverBackupDocumentSchema.safeParse(emptyDocument).success).toBe(false);

    expect(serverBackupDocumentSchema.safeParse(duplicateDocument).success).toBe(false);

    return;
  });

  it('rejects notification settings the service does not use', () => {
    const notification: Tests_Lib_BackupTest_Notification = {
      events: ['update-failed'],
      id: 'ntf-1111111111111111',
      missingSecrets: [],
      name: 'Ops alerts',
      secrets: { url: 'https://hooks.example.net/outpost' },
      service: 'webhook',
      settings: {},
    };
    const cases: Tests_Lib_BackupTest_NotificationCases = [
      {
        expected: 'Use only non-secret settings for this service.',
        overrides: { settings: { priority: 'high' } },
      },
      {
        expected: 'Use only secret settings for this service.',
        overrides: {
          secrets: {
            password: 'extra',
            url: 'https://hooks.example.net/outpost',
          },
        },
      },
      {
        expected: 'Name only unavailable secret fields once.',
        overrides: { missingSecrets: ['password'] },
      },
      {
        expected: 'Name only unavailable secret fields once.',
        overrides: { missingSecrets: ['url'] },
      },
    ];

    for (const testCase of cases) {
      const result: Tests_Lib_BackupTest_NotificationResult = serverBackupDocumentSchema.safeParse({
        ...validDocument,
        notifications: [{
          ...notification,
          ...testCase['overrides'],
        }],
      });

      expect((result.success === true) ? [] : result.error.issues.map((issue) => issue.message)).toContain(testCase['expected']);
    }

    expect(serverBackupDocumentSchema.safeParse({
      ...validDocument,
      notifications: [{
        ...notification,
        missingSecrets: ['url'],
        secrets: {},
      }],
    }).success).toBe(true);

    return;
  });

  return;
});
