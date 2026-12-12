import type {
  AddressInfo,
  Socket,
} from 'node:net';

import type {
  Startup_StartServer_Config,
  Startup_StartServer_Engine,
  Startup_StartServer_Handle,
} from '../startup.d.ts';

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
 * Tests - Startup - Start Server - Closes The Server When Docker Ping Fails After Binding.
 *
 * @since 1.2.6
 */
export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_DataDirectory = string;

export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Engine = Startup_StartServer_Engine;

export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Config = Startup_StartServer_Config;

export type Tests_Startup_StartServer_ClosesTheServerWhenDockerPingFailsAfterBinding_Started = Startup_StartServer_Handle;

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
