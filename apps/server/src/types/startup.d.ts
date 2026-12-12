import type { Server } from 'node:http';

import type { Cron } from 'croner';
import type { Express } from 'express';
import type {
  DockerContainerSummary,
  DockerEngine,
} from 'outpost-package-docker-engine';
import type { UpdateReport } from 'outpost-package-updater';

import type { Runner as Handoff } from '../handoff.js';
import type { Runner as History } from '../history.js';
import type { Runner as ImageConfigCache } from '../image-config-cache.js';
import type { Runner as Notifier } from '../lib/notifier.js';
import type { Runner as State } from '../lib/state.js';
import type { Runner as Scheduler } from '../scheduler.js';
import type { Config_LoadConfig_Settings } from './config.d.ts';
import type { Handoff_Pending } from './handoff.d.ts';
import type { Lib_State_Runner_PrepareSetupClaim_Returns } from './lib/state.d.ts';
import type { SelfUpdate_Context } from './self-update.d.ts';
import type { Shared_CheckReport } from './shared.d.ts';

/**
 * Startup - Start Server.
 *
 * @since 1.2.6
 */
export type Startup_StartServer_Config = Config_LoadConfig_Settings;

export type Startup_StartServer_Engine = Pick<
  DockerEngine,
  'connectNetwork'
  | 'createContainer'
  | 'inspectContainer'
  | 'inspectImage'
  | 'listContainers'
  | 'listContainersByLabel'
  | 'ping'
  | 'pullImage'
  | 'removeContainer'
  | 'removeImage'
  | 'renameContainer'
  | 'startContainer'
  | 'stopContainer'
>;

export type Startup_StartServer_Returns = Promise<Startup_StartServer_Handle>;

export type Startup_StartServer_Handle_Close = () => Promise<void>;

export type Startup_StartServer_Handle_Ready = Promise<void>;

export type Startup_StartServer_Handle_Server = Server;

export type Startup_StartServer_Handle = {
  close: Startup_StartServer_Handle_Close;
  ready: Startup_StartServer_Handle_Ready;
  server: Startup_StartServer_Handle_Server;
};

export type Startup_StartServer_Handoff = Handoff;

export type Startup_StartServer_ImageConfigCache = ImageConfigCache;

export type Startup_StartServer_History = History;

export type Startup_StartServer_State = State;

export type Startup_StartServer_Notifier = Notifier;

export type Startup_StartServer_SetupClaim = Lib_State_Runner_PrepareSetupClaim_Returns;

export type Startup_StartServer_SelfUpdateContext = SelfUpdate_Context;

export type Startup_StartServer_Scheduler = Scheduler;

export type Startup_StartServer_Report = UpdateReport;

export type Startup_StartServer_CheckReport = Shared_CheckReport;

export type Startup_StartServer_NextRun = Date | null;

export type Startup_StartServer_Job = Cron;

export type Startup_StartServer_App = Express;

export type Startup_StartServer_Server = Server;

export type Startup_StartServer_ListeningServer = Server;

export type Startup_StartServer_NextRunAt = Date | null;

export type Startup_StartServer_NextRunLabel = string;

export type Startup_StartServer_ModeSuffix = string;

export type Startup_StartServer_Close = () => Promise<void>;

export type Startup_StartServer_Ready = Promise<void>;

export type Startup_StartServer_StartupContainers = DockerContainerSummary[];

export type Startup_StartServer_ManagedContainers = DockerContainerSummary[];

export type Startup_StartServer_SelfContainer = DockerContainerSummary | undefined;

export type Startup_StartServer_PendingSelfUpdate = Handoff_Pending | undefined;
