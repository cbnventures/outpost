import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  utimesSync,
} from 'node:fs';
import { createConnection } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  applyRuntimeSettings,
  defaultRuntimeSettings,
  loadConfig,
} from '../config.js';
import { Runner as State } from '../lib/state.js';
import { startServer } from '../startup.js';

import type {
  Tests_Startup_AppDependencies,
  Tests_Startup_AppModule,
  Tests_Startup_HandOverContext,
  Tests_Startup_HandOverRequest,
  Tests_Startup_HandOverTrigger,
  Tests_Startup_RunUpdateCycleAction,
  Tests_Startup_RunUpdateCycleContainerIds,
  Tests_Startup_RunUpdateCycleDependencies,
  Tests_Startup_RunUpdateCycleOptions,
  Tests_Startup_RunUpdateCycleRollback,
  Tests_Startup_SelfUpdateMocks,
  Tests_Startup_SelfUpdateModule,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Address,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Body,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Config,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_DataDirectory,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Engine,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ListContainersPromise,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_PingPromise,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ResolveListContainers,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ResolvePing,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Response,
  Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Started,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Address,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Config,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_DataDirectory,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Engine,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_PingPromise,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_RaceResult,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_RejectPing,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Socket,
  Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Started,
  Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Config,
  Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_DataDirectory,
  Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Engine,
  Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Started,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_ChangedSettings,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Config,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_DataDirectory,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Dependencies,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Engine,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_SeedState,
  Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Started,
  Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_BackupDirectory,
  Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Config,
  Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_DataDirectory,
  Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Engine,
  Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Old,
  Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Started,
  Tests_Startup_UpdateResult,
  Tests_Startup_UpdaterModule,
} from '../types/tests/startup.test.d.ts';

/**
 * Tests - Startup - Self Update Mocks.
 *
 * Records the dashboard dependencies and the volume backup limit each
 * self-update hand-off receives. Cycles run normally unless a test asks
 * for one that reaches Outpost's own container.
 *
 * @since 1.3.0
 */
const selfUpdateMocks: Tests_Startup_SelfUpdateMocks = vi.hoisted(() => ({
  appDependencies: [],
  handedOverMaxMib: [],
  updateSelf: false,
}));

vi.mock('../app.js', async (importOriginal) => {
  const actual: Tests_Startup_AppModule = await importOriginal<Tests_Startup_AppModule>();

  return {
    ...actual,
    createApp: (dependencies: Tests_Startup_AppDependencies) => {
      selfUpdateMocks['appDependencies'].push(dependencies);

      return actual.createApp(dependencies);
    },
  };
});

vi.mock('../self-update.js', async (importOriginal) => ({
  ...(await importOriginal<Tests_Startup_SelfUpdateModule>()),
  handOver: async (request: Tests_Startup_HandOverRequest, _trigger: Tests_Startup_HandOverTrigger, context: Tests_Startup_HandOverContext) => {
    selfUpdateMocks['handedOverMaxMib'].push(context['settings']['volumeBackupMaxMib']);

    return {
      container: request['container']['Name'].replace('/', ''),
      image: request['reference'],
      status: 'updated',
      detail: 'Handed over',
    };
  },
}));

vi.mock('outpost-package-updater', async (importOriginal) => {
  const actual: Tests_Startup_UpdaterModule = await importOriginal<Tests_Startup_UpdaterModule>();

  return {
    ...actual,
    runUpdateCycle: async (options: Tests_Startup_RunUpdateCycleOptions, dependencies: Tests_Startup_RunUpdateCycleDependencies, containerIds: Tests_Startup_RunUpdateCycleContainerIds, action: Tests_Startup_RunUpdateCycleAction, rollback: Tests_Startup_RunUpdateCycleRollback) => {
      if (selfUpdateMocks['updateSelf'] === false || dependencies['updateSelf'] === undefined) {
        return actual.runUpdateCycle(options, dependencies, containerIds, action, rollback);
      }

      const result: Tests_Startup_UpdateResult = await dependencies.updateSelf({
        container: {
          Id: 'outpost-id',
          Name: '/outpost',
          Image: 'sha256:old',
          Config: { Image: 'cbnventures/outpost:latest' },
          HostConfig: {
            AutoRemove: false,
            NetworkMode: 'bridge',
          },
          NetworkSettings: { Networks: { bridge: {} } },
          State: {
            Running: true,
            Status: 'running',
          },
        },
        newImageId: 'sha256:new',
        newImageReference: 'cbnventures/outpost@sha256:new',
        reference: 'cbnventures/outpost:latest',
        results: [],
        startedAt: '2026-12-14T04:00:00.000Z',
        backupVolumes: [],
      });

      return {
        startedAt: '2026-12-14T04:00:00.000Z',
        finishedAt: '2026-12-14T04:00:01.000Z',
        results: [result],
      };
    },
  };
});

/**
 * Tests - Startup - Start Server.
 *
 * Verifies the HTTP server binds /health before slow Docker Engine startup
 * calls finish, and cleans up if Docker ping rejects afterwards.
 *
 * @since 1.2.6
 */
describe('startServer', () => {
  it('binds /health before slow Docker startup calls finish', async () => {
    const dataDirectory: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_DataDirectory = mkdtempSync(join(tmpdir(), 'outpost-startup-'));
    let resolvePing: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ResolvePing = () => undefined;
    let resolveListContainers: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ResolveListContainers = () => undefined;
    const pingPromise: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_PingPromise = new Promise((resolve) => {
      resolvePing = resolve;

      return;
    });
    const listContainersPromise: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ListContainersPromise = new Promise((resolve) => {
      resolveListContainers = resolve;

      return;
    });
    const engine: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Engine = {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      inspectContainer: vi.fn(async () => Promise.reject(new Error('not called'))),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => {
        await listContainersPromise;

        return [];
      }),
      listContainersByLabel: vi.fn(async () => []),
      ping: vi.fn(async () => pingPromise),
      pullImage: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
    };
    const config: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Config = {
      ...loadConfig({ OUTPOST_DATA_DIRECTORY: dataDirectory }),
      port: 0,
    };

    try {
      const started: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Started = await startServer(config, engine);
      const address: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Address = started['server'].address();

      if (address === null || typeof address === 'string') {
        throw new Error('The test server did not bind an ephemeral TCP port.');
      }

      // /health must respond while ping() and listContainers() are still unresolved.
      const response: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Response = await fetch(`http://127.0.0.1:${String(address['port'])}/health`);
      const body: Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Body = await response.json();

      expect(response['status']).toBe(200);

      expect(body).toStrictEqual({ status: 'ok' });

      expect(engine['ping']).toHaveBeenCalledTimes(1);

      expect(engine['listContainers']).not.toHaveBeenCalled();

      resolvePing();
      resolveListContainers();

      await started['ready'];

      expect(engine['listContainers']).toHaveBeenCalled();

      await started.close();
    } finally {
      rmSync(dataDirectory, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('closes the server when Docker ping fails after binding', async () => {
    const dataDirectory: Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_DataDirectory = mkdtempSync(join(tmpdir(), 'outpost-startup-fail-'));
    const engine: Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Engine = {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      inspectContainer: vi.fn(async () => Promise.reject(new Error('not called'))),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => []),
      listContainersByLabel: vi.fn(async () => []),
      ping: vi.fn(async () => Promise.reject(new Error('connect EACCES /var/run/docker.sock'))),
      pullImage: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
    };
    const config: Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Config = {
      ...loadConfig({ OUTPOST_DATA_DIRECTORY: dataDirectory }),
      port: 0,
    };

    try {
      const started: Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Started = await startServer(config, engine);

      await expect(started['ready']).rejects.toThrow('connect EACCES /var/run/docker.sock');

      expect(started['server']['listening']).toBe(false);
    } finally {
      rmSync(dataDirectory, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('closes promptly with open keep-alive connections when Docker ping fails', async () => {
    const dataDirectory: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_DataDirectory = mkdtempSync(join(tmpdir(), 'outpost-startup-keepalive-'));
    let rejectPing: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_RejectPing = () => undefined;
    const pingPromise: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_PingPromise = new Promise((_resolve, reject) => {
      rejectPing = reject;

      return;
    });
    const engine: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Engine = {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      inspectContainer: vi.fn(async () => Promise.reject(new Error('not called'))),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => []),
      listContainersByLabel: vi.fn(async () => []),
      ping: vi.fn(async () => pingPromise),
      pullImage: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
    };
    const config: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Config = {
      ...loadConfig({ OUTPOST_DATA_DIRECTORY: dataDirectory }),
      port: 0,
    };
    let socket: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Socket = undefined;

    try {
      const started: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Started = await startServer(config, engine);
      const address: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Address = started['server'].address();

      if (address === null || typeof address === 'string') {
        throw new Error('The test server did not bind an ephemeral TCP port.');
      }

      socket = createConnection({
        host: '127.0.0.1',
        port: address['port'],
      });

      const activeSocket: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Socket = socket;

      await new Promise<void>((resolve, reject) => {
        activeSocket.once('error', reject);
        activeSocket.once('connect', () => {
          // Leave an active in-flight HTTP request open (like an SSE stream or slow client).
          activeSocket.write([
            'GET /health HTTP/1.1',
            'Host: 127.0.0.1',
            '',
          ].join('\r\n'));

          setTimeout(() => {
            resolve();

            return;
          }, 25);

          return;
        });

        return;
      });

      rejectPing(new Error('connect EACCES /var/run/docker.sock'));

      const raceResult: Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_RaceResult = await Promise.race([
        started['ready'].then(() => 'resolved', () => 'rejected'),
        new Promise<string>((resolve) => {
          setTimeout(() => {
            resolve('timed-out');

            return;
          }, 500);

          return;
        }),
      ]);

      expect(raceResult).toBe('rejected');

      expect(started['server']['listening']).toBe(false);
    } finally {
      if (socket !== undefined) {
        socket.destroy();
      }

      rmSync(dataDirectory, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('removes leftover volume backup staging folders from an interrupted update', async () => {
    const dataDirectory: Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_DataDirectory = mkdtempSync(join(tmpdir(), 'outpost-startup-orphans-'));
    const backupDirectory: Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_BackupDirectory = join(dataDirectory, 'volume-backups');
    const old: Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Old = new Date(Date.now() - (24 * 60 * 60 * 1000));
    const engine: Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Engine = {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      inspectContainer: vi.fn(async () => Promise.reject(new Error('not called'))),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => []),
      listContainersByLabel: vi.fn(async () => []),
      ping: vi.fn(async () => undefined),
      pullImage: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
    };
    const config: Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Config = {
      ...loadConfig({ OUTPOST_DATA_DIRECTORY: dataDirectory }),
      port: 0,
    };

    try {
      mkdirSync(join(backupDirectory, 'outpost-volbackup-web-abc123'), { recursive: true });
      utimesSync(join(backupDirectory, 'outpost-volbackup-web-abc123'), old, old);

      mkdirSync(join(backupDirectory, 'outpost-volbackup-outpost-def456'), { recursive: true });

      const started: Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Started = await startServer(config, engine);

      expect(existsSync(join(backupDirectory, 'outpost-volbackup-web-abc123'))).toBe(false);

      // A self-update helper can still be using a fresh folder while the new Outpost starts.
      expect(existsSync(join(backupDirectory, 'outpost-volbackup-outpost-def456'))).toBe(true);

      await started['ready'];

      await started.close();
    } finally {
      rmSync(dataDirectory, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  it('hands the saved volume backup limit to a self-update, before and after it changes', async () => {
    const dataDirectory: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_DataDirectory = mkdtempSync(join(tmpdir(), 'outpost-startup-limit-'));
    const engine: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Engine = {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      inspectContainer: vi.fn(async () => Promise.reject(new Error('not called'))),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => []),
      listContainersByLabel: vi.fn(async () => []),
      ping: vi.fn(async () => undefined),
      pullImage: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
    };
    const config: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Config = {
      ...loadConfig({ OUTPOST_DATA_DIRECTORY: dataDirectory }),
      port: 0,
    };
    const seedState: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_SeedState = new State(config['dataDirectory'], undefined, config['databaseDirectory'], config['installationKeyFile']);

    seedState.setRuntimeSettings({
      ...defaultRuntimeSettings,
      volumeBackupMaxMib: 2048,
    });

    seedState.close();

    selfUpdateMocks['appDependencies'].length = 0;
    selfUpdateMocks['handedOverMaxMib'].length = 0;
    Reflect.set(selfUpdateMocks, 'updateSelf', true);

    let started: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Started = undefined;

    try {
      started = await startServer(config, engine);

      await started['ready'];

      const dependencies: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Dependencies = selfUpdateMocks['appDependencies'][0];

      if (dependencies === undefined) {
        throw new Error('startServer did not create the dashboard app.');
      }

      expect(dependencies['scheduler'].trigger('dashboard')).toBe(true);

      await vi.waitFor(() => {
        expect(selfUpdateMocks['handedOverMaxMib']).toStrictEqual([2048]);

        return;
      });

      const changedSettings: Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_ChangedSettings = {
        ...defaultRuntimeSettings,
        volumeBackupMaxMib: 4096,
      };

      if (dependencies['onRuntimeSettingsChanged'] === undefined) {
        throw new Error('startServer did not pass a settings-change callback.');
      }

      // The Settings page saves the new values into the config, then reports the change.
      applyRuntimeSettings(config, changedSettings);

      dependencies.onRuntimeSettingsChanged(changedSettings);

      await vi.waitFor(() => {
        expect(dependencies['scheduler'].trigger('dashboard')).toBe(true);

        return;
      });

      await vi.waitFor(() => {
        expect(selfUpdateMocks['handedOverMaxMib']).toStrictEqual([
          2048,
          4096,
        ]);

        return;
      });

      await vi.waitFor(() => {
        expect(dependencies['scheduler'].getState()['running']).toBe(false);

        return;
      });
    } finally {
      if (started !== undefined) {
        await started.close();
      }

      Reflect.set(selfUpdateMocks, 'updateSelf', false);

      rmSync(dataDirectory, {
        force: true,
        recursive: true,
      });
    }

    return;
  });

  return;
});
