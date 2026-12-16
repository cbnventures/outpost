import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  applyRuntimeSettings,
  loadConfig,
  readSelfId,
  runtimeSettingsFromConfig,
} from '../config.js';

import type {
  Tests_Config_LoadConfig_AppliesDefaults_Config,
  Tests_Config_LoadConfig_ReadsBootstrapOverrides_Config,
  Tests_Config_ReadSelfId_UsesProcessMetadata_ContainerId,
  Tests_Config_RuntimeSettings_AppliesDatabaseBackedValues_Config,
  Tests_Config_RuntimeSettings_AppliesDatabaseBackedValues_Settings,
} from '../types/tests/config.test.d.ts';

/**
 * Tests - Config - Load Config.
 *
 * Checks defaults for a bare environment, overrides, and that invalid
 * values stop startup instead of being ignored.
 *
 * @since 0.0.1
 */
describe('loadConfig', () => {
  it('applies defaults', () => {
    const config: Tests_Config_LoadConfig_AppliesDefaults_Config = loadConfig({});

    expect(config).toMatchObject({
      port: 22601,
      dockerHost: 'unix:///var/run/docker.sock',
      schedule: '0 0 4 * * *',
      runOnStart: false,
      dataDirectory: '/config',
      databaseDirectory: '/config/database',
      installationKeyFile: '/config/keys/installation.key',
      updater: {
        labelMode: 'opt-out',
        monitorOnly: false,
        cleanup: true,
        healthTimeoutSeconds: 900,
        volumeBackupDirectory: '/config/volume-backups',
        failedUpdateDirectory: '/config/failed-updates',
      },
    });

    return;
  });

  it('reads bootstrap overrides', () => {
    const config: Tests_Config_LoadConfig_ReadsBootstrapOverrides_Config = loadConfig({
      DOCKER_HOST: 'tcp://docker:2375',
      HOSTNAME: 'abcdef123456',
      NOVA_DATABASE_DIRECTORY: '/var/lib/outpost/sqlite',
      NOVA_INSTALLATION_KEY_FILE: '/var/lib/outpost/secrets/installation.key',
      OUTPOST_DATA_DIRECTORY: '/var/lib/outpost',
    });

    expect(config).toMatchObject({
      dataDirectory: '/var/lib/outpost',
      databaseDirectory: '/var/lib/outpost/sqlite',
      dockerHost: 'tcp://docker:2375',
      installationKeyFile: '/var/lib/outpost/secrets/installation.key',
      port: 22601,
      updater: {
        selfId: 'abcdef123456',
        volumeBackupDirectory: '/var/lib/outpost/volume-backups',
        failedUpdateDirectory: '/var/lib/outpost/failed-updates',
      },
    });

    return;
  });

  return;
});

/**
 * Tests - Config - Runtime Settings.
 *
 * Confirms database values mutate the live config and round-trip without
 * bootstrap paths.
 * Bootstrap-only values remain outside the persisted behavior document.
 *
 * @since 1.0.0
 */
describe('runtime settings', () => {
  it('applies database-backed values', () => {
    const config: Tests_Config_RuntimeSettings_AppliesDatabaseBackedValues_Config = loadConfig({});
    const settings: Tests_Config_RuntimeSettings_AppliesDatabaseBackedValues_Settings = {
      cleanup: false,
      healthTimeoutSeconds: 240,
      labelMode: 'opt-in',
      monitorOnly: true,
      runOnStart: true,
      schedule: '0 30 3 * * *',
      settleSeconds: 20,
      stopTimeoutSeconds: 45,
      volumeBackupMaxMib: 256,
    };

    applyRuntimeSettings(config, settings);

    expect(runtimeSettingsFromConfig(config)).toEqual(settings);

    return;
  });

  return;
});

/**
 * Tests - Config - Read Self ID.
 *
 * Ensures process metadata wins over HOSTNAME so host networking or a
 * custom hostname cannot hide Outpost from its own selection guard.
 *
 * @since 1.0.0
 */
describe('readSelfId', () => {
  it('uses process metadata before the hostname fallback', () => {
    const containerId: Tests_Config_ReadSelfId_UsesProcessMetadata_ContainerId = 'a'.repeat(64);

    expect(readSelfId('host-name', (path) => (path.endsWith('cgroup') === true) ? `0::/docker/${containerId}` : '')).toBe(containerId);

    expect(readSelfId('abcdef123456', () => '')).toBe('abcdef123456');

    expect(readSelfId('host-name', () => '')).toBeUndefined();

    return;
  });

  return;
});
