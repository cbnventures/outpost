import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';

import type { Runner } from '../../engine.js';
import type {
  Shared_ContainerInspect,
  Shared_ContainerSummary,
  Shared_ImageInspect,
} from '../shared.d.ts';

/**
 * Engine - Engine.
 *
 * @since 0.0.1
 */
export type Tests_Engine_Engine_SocketPath = string;

export type Tests_Engine_Engine_Server = Server;

export type Tests_Engine_Engine_Engine = Runner;

/**
 * Engine - Engine - Drives Container And Image Endpoints Over A Tcp Docker Host.
 *
 * @since 1.2.4
 */
export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Requests = {
  body: string;
  contentType: string | undefined;
  registryAuth: string | string[] | undefined;
  route: string;
}[];

export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_TcpServer = Server;

export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Chunks = Buffer[];

export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Route = string;

export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Address = AddressInfo | string | null;

export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_TcpEngine = Runner;

export type Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_CreatedId = string;

/**
 * Engine - Engine - Fails Cleanly When A Tcp Docker Host On The Default Port Is Not Listening.
 *
 * @since 1.2.4
 */
export type Tests_Engine_Engine_FailsCleanlyWhenATcpDockerHostOnTheDefaultPortIsNotListening_DefaultPortEngine = Runner;

/**
 * Engine - Engine - Lists All Containers When Requested.
 *
 * @since 1.1.0
 */
export type Tests_Engine_Engine_ListsAllContainersWhenRequested_Containers = Shared_ContainerSummary[];

/**
 * Engine - Engine - Lists Stopped Containers By Label.
 *
 * @since 1.0.0
 */
export type Tests_Engine_Engine_ListsStoppedContainersByLabel_Containers = Shared_ContainerSummary[];

/**
 * Engine - Engine - Parses Container Health Logs And Failing Streak.
 *
 * @since 1.2.6
 */
export type Tests_Engine_Engine_ParsesContainerHealthLogsAndFailingStreak_Inspected = Shared_ContainerInspect;

export type Tests_Engine_Engine_ParsesContainerHealthLogsAndFailingStreak_Health = Shared_ContainerInspect['State']['Health'];

/**
 * Engine - Engine - Reads The Exit Code Of A Stopped Container.
 *
 * @since 1.0.0
 */
export type Tests_Engine_Engine_ReadsTheExitCodeOfAStoppedContainer_Inspected = Shared_ContainerInspect;

/**
 * Engine - Engine - Reports Daemon Error Messages.
 *
 * @since 0.0.1
 */
export type Tests_Engine_Engine_ReportsDaemonErrorMessages_Request = Promise<unknown>;

/**
 * Engine - Engine - Treats Missing Images As Undefined.
 *
 * @since 0.0.1
 */
export type Tests_Engine_Engine_TreatsMissingImagesAsUndefined_Image = Shared_ImageInspect | undefined;

/**
 * Engine - Engine - Validates Container List Responses.
 *
 * @since 0.0.1
 */
export type Tests_Engine_Engine_ValidatesContainerListResponses_Containers = Shared_ContainerSummary[];
