import type { EventEmitter } from 'node:events';
import type { WriteStream } from 'node:fs';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';

import type { Runner } from '../../engine.js';
import type {
  Shared_ContainerInspect,
  Shared_ContainerSummary,
  Shared_ImageInspect,
} from '../shared.d.ts';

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
 * Engine - Engine - Rejects And Removes The Partial Archive When The Stream Closes Before It Completes.
 *
 * @since 1.3.0
 */
export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_TempDirectory = string;

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_ArchiveFile = string;

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_HttpModule = typeof import('node:http');

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_IncomingMessage = EventEmitter & {
  statusCode: number;
  complete: boolean;
  destroy: () => undefined;
  pause: () => undefined;
  resume: () => undefined;
};

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_Callback = (incomingMessage: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_IncomingMessage) => void;

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_ClientRequest = EventEmitter & {
  destroy: () => undefined;
  end: () => void;
};

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_FakeRequest = (options: unknown, callback: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_Callback) => Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_ClientRequest;

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_EngineModule = typeof import('../../engine.js');

export type Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_TruncatedEngine = Runner;

/**
 * Engine - Engine - Reports A Full Disk In Plain Words And Removes The Partial Archive And Log.
 *
 * @since 1.3.0
 */
export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_TempDirectory = string;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_ArchiveFile = string;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_LogFile = string;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_DiskFullError = Error & {
  code: string;
};

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FsModule = typeof import('node:fs');

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_CreateWriteStream = Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FsModule['createWriteStream'];

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_OutputStream = WriteStream;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Chunk = unknown;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Encoding = unknown;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_WriteCallback = (error: Error) => void;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_WriteSync = () => number;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_HttpModule = typeof import('node:http');

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_IncomingMessage = EventEmitter & {
  statusCode: number;
  complete: boolean;
  destroy: () => undefined;
  pause: () => undefined;
  resume: () => undefined;
};

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Callback = (incomingMessage: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_IncomingMessage) => void;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_ClientRequest = EventEmitter & {
  destroy: () => undefined;
  end: () => void;
};

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FakeRequest = (options: unknown, callback: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Callback) => Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_ClientRequest;

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_EngineModule = typeof import('../../engine.js');

export type Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FullDiskEngine = Runner;

/**
 * Engine - Engine - Reports Daemon Error Messages.
 *
 * @since 0.0.1
 */
export type Tests_Engine_Engine_ReportsDaemonErrorMessages_Request = Promise<unknown>;

/**
 * Engine - Engine.
 *
 * @since 0.0.1
 */
export type Tests_Engine_Engine_SocketPath = string;

export type Tests_Engine_Engine_Server = Server;

export type Tests_Engine_Engine_Engine = Runner;

/**
 * Engine - Engine - Streams Container Archives And Enforces The Size Limit.
 *
 * @since 1.3.0
 */
export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_TempDirectory = string;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveFile = string;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_OversizedFile = string;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_UploadedBodies = Buffer[];

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveServer = Server;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Chunks = Buffer[];

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Address = AddressInfo | string | null;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveEngine = Runner;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_BytesWritten = number;

export type Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Downloaded = Buffer;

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

/**
 * Engine - Engine - Waits For Containers To Stop And Streams Their Whole Logs.
 *
 * @since 1.3.0
 */
export type Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_TempDirectory = string;

export type Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_RequestedPaths = string[];

export type Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Frame = Buffer;

export type Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_LogsServer = Server;

export type Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Address = AddressInfo | string | null;

export type Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_LogsEngine = Runner;

/**
 * Engine - Engine - Waits For The Archive File To Close Before Rejecting An Oversized First Chunk.
 *
 * @since 1.3.0
 */
export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_TempDirectory = string;

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_ArchiveFile = string;

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OpenedStreams = WriteStream[];

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FsModule = typeof import('node:fs');

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_CreateWriteStream = Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FsModule['createWriteStream'];

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OutputStream = WriteStream;

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_HttpModule = typeof import('node:http');

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_IncomingMessage = EventEmitter & {
  statusCode: number;
  complete: boolean;
  destroy: () => undefined;
  pause: () => undefined;
  resume: () => undefined;
};

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_Callback = (incomingMessage: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_IncomingMessage) => void;

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_ClientRequest = EventEmitter & {
  destroy: () => undefined;
  end: () => void;
};

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FakeRequest = (options: unknown, callback: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_Callback) => Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_ClientRequest;

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_EngineModule = typeof import('../../engine.js');

export type Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OversizedEngine = Runner;
