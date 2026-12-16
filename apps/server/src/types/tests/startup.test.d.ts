import type {
  AddressInfo,
  Socket,
} from 'node:net';

import type { Runner as State } from '../../lib/state.js';
import type { App_CreateApp_Dependencies } from '../app.d.ts';
import type {
  SelfUpdate_HandOver_Context,
  SelfUpdate_HandOver_Request,
  SelfUpdate_HandOver_Trigger,
} from '../self-update.d.ts';
import type { Shared_RuntimeSettings } from '../shared.d.ts';
import type {
  Startup_StartServer_Config,
  Startup_StartServer_Engine,
  Startup_StartServer_Handle,
} from '../startup.d.ts';

/**
 * Tests - Startup - Self Update Mocks.
 *
 * @since 1.3.0
 */
export type Tests_Startup_AppDependencies = App_CreateApp_Dependencies;

export type Tests_Startup_SelfUpdateMocks = {
  appDependencies: Tests_Startup_AppDependencies[];
  handedOverMaxMib: number[];
  updateSelf: boolean;
};

export type Tests_Startup_AppModule = typeof import('../../app.js');

export type Tests_Startup_SelfUpdateModule = typeof import('../../self-update.js');

export type Tests_Startup_UpdaterModule = typeof import('outpost-package-updater');

export type Tests_Startup_HandOverRequest = SelfUpdate_HandOver_Request;

export type Tests_Startup_HandOverTrigger = SelfUpdate_HandOver_Trigger;

export type Tests_Startup_HandOverContext = SelfUpdate_HandOver_Context;

export type Tests_Startup_RunUpdateCycleArgs = Parameters<Tests_Startup_UpdaterModule['runUpdateCycle']>;

export type Tests_Startup_RunUpdateCycleOptions = Tests_Startup_RunUpdateCycleArgs[0];

export type Tests_Startup_RunUpdateCycleDependencies = Tests_Startup_RunUpdateCycleArgs[1];

export type Tests_Startup_RunUpdateCycleContainerIds = Tests_Startup_RunUpdateCycleArgs[2];

export type Tests_Startup_RunUpdateCycleAction = Tests_Startup_RunUpdateCycleArgs[3];

export type Tests_Startup_RunUpdateCycleRollback = Tests_Startup_RunUpdateCycleArgs[4];

export type Tests_Startup_UpdateResult = Awaited<ReturnType<NonNullable<Tests_Startup_RunUpdateCycleDependencies['updateSelf']>>>;

/**
 * Tests - Startup - Start Server - Binds Health Before Slow Docker Startup Calls Finish.
 *
 * @since 1.2.6
 */
export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_DataDirectory = string;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ResolvePing = () => void;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ResolveListContainers = () => void;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_PingPromise = Promise<void>;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_ListContainersPromise = Promise<void>;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Engine = Startup_StartServer_Engine;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Config = Startup_StartServer_Config;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Started = Startup_StartServer_Handle;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Address = AddressInfo | string | null;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Response = Response;

export type Tests_Startup_StartServer_BindsHealthBeforeSlowDockerStartupCallsFinish_Body = unknown;

/**
 * Tests - Startup - Start Server - Closes Promptly With Open Keep Alive Connections When Docker Ping Fails.
 *
 * @since 1.2.6
 */
export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_DataDirectory = string;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_RejectPing = (reason?: unknown) => void;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_PingPromise = Promise<void>;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Engine = Startup_StartServer_Engine;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Config = Startup_StartServer_Config;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Started = Startup_StartServer_Handle;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Address = AddressInfo | string | null;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_Socket = Socket | undefined;

export type Tests_Startup_StartServer_ClosesPromptlyWithOpenKeepAliveConnectionsWhenDockerPingFails_RaceResult = string;

/**
 * Tests - Startup - Start Server - Closes The Server When Docker Ping Fails After Binding.
 *
 * @since 1.2.6
 */
export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_DataDirectory = string;

export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Engine = Startup_StartServer_Engine;

export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Config = Startup_StartServer_Config;

export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Started = Startup_StartServer_Handle;

/**
 * Tests - Startup - Start Server - Hands The Saved Volume Backup Limit To A Self Update Before And After It Changes.
 *
 * @since 1.3.0
 */
export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_DataDirectory = string;

export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Engine = Startup_StartServer_Engine;

export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Config = Startup_StartServer_Config;

export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_SeedState = State;

export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Started = Startup_StartServer_Handle | undefined;

export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_Dependencies = Tests_Startup_AppDependencies | undefined;

export type Tests_Startup_StartServer_HandsTheSavedVolumeBackupLimitToASelfUpdateBeforeAndAfterItChanges_ChangedSettings = Shared_RuntimeSettings;

/**
 * Tests - Startup - Start Server - Removes Leftover Volume Backup Staging Folders From An Interrupted Update.
 *
 * @since 1.3.0
 */
export type Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_DataDirectory = string;

export type Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_BackupDirectory = string;

export type Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Old = Date;

export type Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Engine = Startup_StartServer_Engine;

export type Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Config = Startup_StartServer_Config;

export type Tests_Startup_StartServer_RemovesLeftoverVolumeBackupStagingFoldersFromAnInterruptedUpdate_Started = Startup_StartServer_Handle;
