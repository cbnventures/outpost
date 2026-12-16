import { join } from 'node:path';

import { Cron } from 'croner';
import {
  removeOrphanedVolumeBackups,
  runUpdateCycle,
  selectContainers,
} from 'outpost-package-updater';

import { createApp } from './app.js';
import {
  applyRuntimeSettings,
  defaultRuntimeSettings,
} from './config.js';
import { Runner as Handoff } from './handoff.js';
import { Runner as History } from './history.js';
import {
  pruneImageConfigs,
  resolveImageConfig,
  Runner as ImageConfigCache,
} from './image-config-cache.js';
import { timedFetch } from './lib/debug-timing.js';
import {
  isDebugLogging,
  logInfo,
  logWarn,
  setDebugLogging,
} from './lib/logger.js';
import { Runner as Notifier } from './lib/notifier.js';
import { Runner as State } from './lib/state.js';
import {
  Runner as Scheduler,
  scheduledCycleAction,
} from './scheduler.js';
import {
  finishSelfUpdate,
  handOver,
  removeExitedHelpers,
} from './self-update.js';

import type {
  Startup_StartServer_App,
  Startup_StartServer_CheckReport,
  Startup_StartServer_Close,
  Startup_StartServer_Config,
  Startup_StartServer_Engine,
  Startup_StartServer_Handoff,
  Startup_StartServer_History,
  Startup_StartServer_ImageConfigCache,
  Startup_StartServer_Job,
  Startup_StartServer_ListeningServer,
  Startup_StartServer_ManagedContainers,
  Startup_StartServer_ModeSuffix,
  Startup_StartServer_NextRun,
  Startup_StartServer_NextRunAt,
  Startup_StartServer_NextRunLabel,
  Startup_StartServer_Notifier,
  Startup_StartServer_PendingSelfUpdate,
  Startup_StartServer_Ready,
  Startup_StartServer_Report,
  Startup_StartServer_Returns,
  Startup_StartServer_Scheduler,
  Startup_StartServer_SelfContainer,
  Startup_StartServer_SelfUpdateContext,
  Startup_StartServer_Server,
  Startup_StartServer_SetupClaim,
  Startup_StartServer_StartupContainers,
  Startup_StartServer_State,
} from './types/startup.d.ts';

/**
 * Startup - Start Server.
 *
 * Opens local state, binds the HTTP server so /health responds immediately,
 * and then connects to Docker Engine to warm caches and resume pending work.
 *
 * @param {Startup_StartServer_Config} config - Config.
 * @param {Startup_StartServer_Engine} engine - Engine.
 *
 * @returns {Startup_StartServer_Returns}
 *
 * @since 1.2.6
 */
export async function startServer(config: Startup_StartServer_Config, engine: Startup_StartServer_Engine): Startup_StartServer_Returns {
  const handoff: Startup_StartServer_Handoff = new Handoff(join(config['dataDirectory'], 'self-update.json'));
  const imageConfigCache: Startup_StartServer_ImageConfigCache = new ImageConfigCache(join(config['dataDirectory'], 'image-config-cache.json'));
  const history: Startup_StartServer_History = new History(join(config['dataDirectory'], 'history.json'), 50);
  const state: Startup_StartServer_State = new State(config['dataDirectory'], undefined, config['databaseDirectory'], config['installationKeyFile']);

  applyRuntimeSettings(config, state.getRuntimeSettings(defaultRuntimeSettings));

  Reflect.set(config['updater'], 'backupVolumeSelections', state.getBackupVolumeSelections());

  // Staging folders from an update that was killed midway are never restored, so they only take up space.
  removeOrphanedVolumeBackups(config['updater'], {
    now: () => new Date(),
    logInfo: (message) => {
      logInfo('updater', message);

      return;
    },
    logWarn: (message) => {
      logWarn('updater', message);

      return;
    },
  });

  setDebugLogging(state.getDebugLogging());

  const notifier: Startup_StartServer_Notifier = new Notifier(state);

  notifier.notifySecretsRemoved(state.getKeyReplacement());

  const setupClaim: Startup_StartServer_SetupClaim = state.prepareSetupClaim();
  const selfUpdateContext: Startup_StartServer_SelfUpdateContext = {
    engine,
    handoff,
    now: () => new Date(),
    settings: {
      cleanup: config['updater']['cleanup'],
      dataDirectory: config['dataDirectory'],
      dockerHost: config['dockerHost'],
      healthTimeoutSeconds: config['updater']['healthTimeoutSeconds'],
      identity: {
        gid: (process.getgid !== undefined) ? process.getgid() : undefined,
        groups: (process.getgroups !== undefined) ? process.getgroups() : [],
        uid: (process.getuid !== undefined) ? process.getuid() : undefined,
      },
      stopTimeoutSeconds: config['updater']['stopTimeoutSeconds'],
      volumeBackupMaxMib: config['updater']['volumeBackupMaxMib'] ?? defaultRuntimeSettings['volumeBackupMaxMib'],
    },
    sleep: async (milliseconds) => {
      await new Promise((resolve) => {
        setTimeout(resolve, milliseconds);

        return;
      });

      return;
    },
  };
  const scheduler: Startup_StartServer_Scheduler = new Scheduler(async (containerIds, source, action, rollback) => {
    const report: Startup_StartServer_Report = await runUpdateCycle(config['updater'], {
      engine,
      fetchFunction: timedFetch(fetch),
      logWarn: (message) => {
        logWarn('updater', message);

        return;
      },
      sleep: selfUpdateContext['sleep'],
      now: () => new Date(),
      findCredentials: (registry) => state.findRegistryCredentials(registry),
      findRejectedImage: (container) => state.findRejectedImage(container),
      findImageConfig: (imageId) => imageConfigCache.find(imageId),
      rememberRejectedImage: (container, imageId) => state.rememberRejectedImage(container, imageId),
      rememberImageConfig: (imageId, imageConfig) => imageConfigCache.remember(imageId, imageConfig),
      forgetRejectedImage: (container) => state.forgetRejectedImage(container),
      pruneImageConfigs: async () => {
        try {
          await pruneImageConfigs(imageConfigCache, engine, handoff);
        } catch {
          // Cache maintenance never prevents a container check or update.
        }

        return;
      },
      updateSelf: async (request) => handOver(request, source, selfUpdateContext),
    }, containerIds, action, rollback);
    const checkReport: Startup_StartServer_CheckReport = {
      ...report,
      action,
      ...((action === 'update' && rollback === false) ? { rollback: false } : {}),
      trigger: source,
    };

    notifier.notifyUpdateReport(checkReport);

    return report;
  }, history, () => {
    // A callback-less Cron only computes times; it never schedules anything.
    const nextRun: Startup_StartServer_NextRun = new Cron(config['schedule']).nextRun();

    return (nextRun !== null) ? nextRun : undefined;
  });

  let job: Startup_StartServer_Job = new Cron(config['schedule'], () => {
    scheduler.trigger('schedule', undefined, scheduledCycleAction(config['updater']['monitorOnly']));

    return;
  });

  const app: Startup_StartServer_App = createApp({
    config,
    history,
    inspectContainer: async (id) => engine.inspectContainer(id),
    listContainers: async (all) => engine.listContainers(all === true),
    notifier,
    onRuntimeSettingsChanged: () => {
      Reflect.set(selfUpdateContext['settings'], 'cleanup', config['updater']['cleanup']);
      Reflect.set(selfUpdateContext['settings'], 'healthTimeoutSeconds', config['updater']['healthTimeoutSeconds']);
      Reflect.set(selfUpdateContext['settings'], 'stopTimeoutSeconds', config['updater']['stopTimeoutSeconds']);
      Reflect.set(selfUpdateContext['settings'], 'volumeBackupMaxMib', config['updater']['volumeBackupMaxMib'] ?? defaultRuntimeSettings['volumeBackupMaxMib']);

      job.stop();

      job = new Cron(config['schedule'], () => {
        scheduler.trigger('schedule', undefined, scheduledCycleAction(config['updater']['monitorOnly']));

        return;
      });

      scheduler.refresh();

      return;
    },
    scheduler,
    state,
  });

  const server: Startup_StartServer_Server = await new Promise((resolve, reject) => {
    const listeningServer: Startup_StartServer_ListeningServer = app.listen(config['port'], (error) => {
      if (error !== undefined) {
        job.stop();

        state.close();

        reject(error);

        return;
      }

      resolve(listeningServer);

      return;
    });

    return;
  });

  const nextRunAt: Startup_StartServer_NextRunAt = job.nextRun();
  const nextRunLabel: Startup_StartServer_NextRunLabel = (nextRunAt !== null) ? nextRunAt.toISOString() : 'never';
  const modeSuffix: Startup_StartServer_ModeSuffix = (config['updater']['monitorOnly'] === true) ? ', monitor only' : '';

  logInfo('server', `Dashboard: http://localhost:${String(config['port'])}/admin/`);
  logInfo('server', `Schedule: ${config['schedule']} (next run ${nextRunLabel})`);
  logInfo('server', `Mode: ${config['updater']['labelMode']}${modeSuffix}`);

  if (isDebugLogging() === true) {
    logInfo('server', 'Debug logging is on.');
  }

  if (setupClaim !== undefined) {
    logInfo('server', 'No account exists yet. Open the dashboard to create it with the setup code.');
    logInfo('server', `Setup code: ${setupClaim['code']}`);
    logInfo('server', `Setup code expires: ${setupClaim['expiresAt']}`);
  }

  /**
   * Startup - Start Server - Close.
   *
   * Stops the cron schedule, closes the listening HTTP server, and releases
   * the SQLite state handle during teardown or failed startup.
   *
   * @returns {Promise<void>}
   *
   * @since 1.2.6
   */
  const close: Startup_StartServer_Close = async () => {
    job.stop();

    await new Promise((resolve) => {
      server.close(() => {
        resolve(undefined);

        return;
      });

      server.closeAllConnections();

      return;
    });

    state.close();

    return;
  };

  // Run slow Docker startup checks after /health is already bound and serving.
  const ready: Startup_StartServer_Ready = (async () => {
    try {
      await engine.ping();
    } catch (error) {
      await close();

      throw error;
    }

    try {
      await pruneImageConfigs(imageConfigCache, engine, handoff);

      const startupContainers: Startup_StartServer_StartupContainers = await engine.listContainers();
      const managedContainers: Startup_StartServer_ManagedContainers = selectContainers(startupContainers, config['updater'])['candidates'];
      const selfContainer: Startup_StartServer_SelfContainer = (config['updater']['selfId'] === undefined) ? undefined : managedContainers.find((container) => container['Id'].startsWith(config['updater']['selfId'] ?? ''));

      if (selfContainer !== undefined) {
        await resolveImageConfig(selfContainer['ImageID'], engine, imageConfigCache);
      }
    } catch {
      // A check retries cache maintenance without preventing the dashboard from starting.
    }

    const pendingSelfUpdate: Startup_StartServer_PendingSelfUpdate = (handoff.read() ?? { version: 1 })['pending'];

    if (pendingSelfUpdate !== undefined) {
      scheduler.resume(pendingSelfUpdate['trigger'], pendingSelfUpdate['startedAt'], async () => {
        const report: Startup_StartServer_Report = await finishSelfUpdate(pendingSelfUpdate, selfUpdateContext);

        notifier.notifyUpdateReport(report);

        return report;
      });
    } else {
      removeExitedHelpers(engine).catch(() => undefined);
    }

    // A check finished after a self-update counts as this start's check.
    if (config['runOnStart'] === true && pendingSelfUpdate === undefined) {
      scheduler.trigger('startup', undefined, scheduledCycleAction(config['updater']['monitorOnly']));
    }

    return;
  })();

  return {
    close,
    ready,
    server,
  };
}
