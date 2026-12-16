import type {
  ReadStream,
  Stats,
  WriteStream,
} from 'node:fs';
import type { ClientRequest } from 'node:http';

import type { z } from 'zod';

import type { errorResponseSchema, pullProgressSchema } from '../schema.js';
import type {
  Shared_ContainerInspect,
  Shared_ContainerSummary,
  Shared_Endpoint,
  Shared_EngineResponse,
  Shared_ImageInspect,
} from './shared.d.ts';

/**
 * Engine.
 *
 * @since 0.0.1
 */
export type Engine_Runner_Endpoint = Shared_Endpoint;

/**
 * Engine - Connect Network.
 *
 * @since 0.0.1
 */
export type Engine_Runner_ConnectNetwork_Network = string;

export type Engine_Runner_ConnectNetwork_ContainerId = string;

export type Engine_Runner_ConnectNetwork_EndpointConfig = Record<string, unknown>;

export type Engine_Runner_ConnectNetwork_Returns = Promise<void>;

export type Engine_Runner_ConnectNetwork_Response = Shared_EngineResponse;

/**
 * Engine - Constructor.
 *
 * @since 0.0.1
 */
export type Engine_Runner_Constructor_DockerHost = string;

/**
 * Engine - Create Container.
 *
 * @since 0.0.1
 */
export type Engine_Runner_CreateContainer_Name = string;

export type Engine_Runner_CreateContainer_Body = Record<string, unknown>;

export type Engine_Runner_CreateContainer_Returns = Promise<string>;

export type Engine_Runner_CreateContainer_Response = Shared_EngineResponse;

/**
 * Engine - Describe Write Error.
 *
 * @since 1.3.0
 */
export type Engine_Runner_DescribeWriteError_Error = unknown;

export type Engine_Runner_DescribeWriteError_DestinationPath = string;

export type Engine_Runner_DescribeWriteError_Returns = Error;

export type Engine_Runner_DescribeWriteError_Code = unknown;

/**
 * Engine - Expect.
 *
 * @since 0.0.1
 */
export type Engine_Runner_Expect_Response = Shared_EngineResponse;

export type Engine_Runner_Expect_AllowedStatusCode = number;

export type Engine_Runner_Expect_AllowedStatusCodes = Engine_Runner_Expect_AllowedStatusCode[];

export type Engine_Runner_Expect_Returns = unknown;

export type Engine_Runner_Expect_Parsed = unknown;

export type Engine_Runner_Expect_ErrorResponse = z.ZodSafeParseResult<z.infer<typeof errorResponseSchema>>;

export type Engine_Runner_Expect_Message = string;

/**
 * Engine - Get Container Archive.
 *
 * @since 1.3.0
 */
export type Engine_Runner_GetContainerArchive_Id = string;

export type Engine_Runner_GetContainerArchive_ContainerPath = string;

export type Engine_Runner_GetContainerArchive_DestinationPath = string;

export type Engine_Runner_GetContainerArchive_MaxBytes = number;

export type Engine_Runner_GetContainerArchive_Returns = Promise<number>;

export type Engine_Runner_GetContainerArchive_Settled = boolean;

export type Engine_Runner_GetContainerArchive_BytesWritten = number;

export type Engine_Runner_GetContainerArchive_OutputStream = WriteStream | undefined;

export type Engine_Runner_GetContainerArchive_ClientRequest = ClientRequest | undefined;

export type Engine_Runner_GetContainerArchive_Fail = (error: unknown) => void;

export type Engine_Runner_GetContainerArchive_Rejection = Error;

export type Engine_Runner_GetContainerArchive_ErrorChunks = Buffer[];

export type Engine_Runner_GetContainerArchive_Buffer = Buffer;

/**
 * Engine - Inspect Container.
 *
 * @since 0.0.1
 */
export type Engine_Runner_InspectContainer_Id = string;

export type Engine_Runner_InspectContainer_Returns = Promise<Shared_ContainerInspect>;

export type Engine_Runner_InspectContainer_Response = Shared_EngineResponse;

/**
 * Engine - Inspect Image.
 *
 * @since 0.0.1
 */
export type Engine_Runner_InspectImage_Reference = string;

export type Engine_Runner_InspectImage_Returns = Promise<Shared_ImageInspect | undefined>;

export type Engine_Runner_InspectImage_Response = Shared_EngineResponse;

/**
 * Engine - List Containers.
 *
 * @since 0.0.1
 */
export type Engine_Runner_ListContainers_All = boolean;

export type Engine_Runner_ListContainers_Returns = Promise<Shared_ContainerSummary[]>;

export type Engine_Runner_ListContainers_Endpoint = string;

export type Engine_Runner_ListContainers_Response = Shared_EngineResponse;

/**
 * Engine - List Containers By Label.
 *
 * @since 1.0.0
 */
export type Engine_Runner_ListContainersByLabel_Label = string;

export type Engine_Runner_ListContainersByLabel_Returns = Promise<Shared_ContainerSummary[]>;

export type Engine_Runner_ListContainersByLabel_Filters = string;

export type Engine_Runner_ListContainersByLabel_Response = Shared_EngineResponse;

/**
 * Engine - Parse Docker Host.
 *
 * @since 0.0.1
 */
export type Engine_Runner_ParseDockerHost_DockerHost = string;

export type Engine_Runner_ParseDockerHost_Returns = Shared_Endpoint;

export type Engine_Runner_ParseDockerHost_Url = URL;

/**
 * Engine - Ping.
 *
 * @since 0.0.1
 */
export type Engine_Runner_Ping_Returns = Promise<void>;

export type Engine_Runner_Ping_Response = Shared_EngineResponse;

/**
 * Engine - Pull Image.
 *
 * @since 0.0.1
 */
export type Engine_Runner_PullImage_Reference = string;

export type Engine_Runner_PullImage_RegistryAuth = string | undefined;

export type Engine_Runner_PullImage_Returns = Promise<void>;

export type Engine_Runner_PullImage_Response = Shared_EngineResponse;

export type Engine_Runner_PullImage_Line = string;

export type Engine_Runner_PullImage_Progress = z.ZodSafeParseResult<z.infer<typeof pullProgressSchema>>;

/**
 * Engine - Put Container Archive.
 *
 * @since 1.3.0
 */
export type Engine_Runner_PutContainerArchive_Id = string;

export type Engine_Runner_PutContainerArchive_ContainerPath = string;

export type Engine_Runner_PutContainerArchive_ArchivePath = string;

export type Engine_Runner_PutContainerArchive_Returns = Promise<void>;

export type Engine_Runner_PutContainerArchive_FileStats = Stats;

export type Engine_Runner_PutContainerArchive_ClientRequest = ClientRequest;

export type Engine_Runner_PutContainerArchive_Chunks = Buffer[];

export type Engine_Runner_PutContainerArchive_InputStream = ReadStream;

/**
 * Engine - Remove Container.
 *
 * @since 0.0.1
 */
export type Engine_Runner_RemoveContainer_Id = string;

export type Engine_Runner_RemoveContainer_Returns = Promise<void>;

export type Engine_Runner_RemoveContainer_Response = Shared_EngineResponse;

/**
 * Engine - Remove Image.
 *
 * @since 0.0.1
 */
export type Engine_Runner_RemoveImage_Id = string;

export type Engine_Runner_RemoveImage_Returns = Promise<boolean>;

export type Engine_Runner_RemoveImage_Response = Shared_EngineResponse;

/**
 * Engine - Rename Container.
 *
 * @since 0.0.1
 */
export type Engine_Runner_RenameContainer_Id = string;

export type Engine_Runner_RenameContainer_Name = string;

export type Engine_Runner_RenameContainer_Returns = Promise<void>;

export type Engine_Runner_RenameContainer_Response = Shared_EngineResponse;

/**
 * Engine - Send.
 *
 * @since 0.0.1
 */
export type Engine_Runner_Send_Method = 'GET' | 'POST' | 'DELETE';

export type Engine_Runner_Send_Path = string;

export type Engine_Runner_Send_Body = Record<string, unknown> | undefined;

export type Engine_Runner_Send_Headers = Record<string, string>;

export type Engine_Runner_Send_Returns = Promise<Shared_EngineResponse>;

export type Engine_Runner_Send_Payload = string | undefined;

export type Engine_Runner_Send_ClientRequest = ClientRequest;

export type Engine_Runner_Send_Chunks = Buffer[];

/**
 * Engine - Start Container.
 *
 * @since 0.0.1
 */
export type Engine_Runner_StartContainer_Id = string;

export type Engine_Runner_StartContainer_Returns = Promise<void>;

export type Engine_Runner_StartContainer_Response = Shared_EngineResponse;

/**
 * Engine - Stop Container.
 *
 * @since 0.0.1
 */
export type Engine_Runner_StopContainer_Id = string;

export type Engine_Runner_StopContainer_TimeoutSeconds = number;

export type Engine_Runner_StopContainer_Returns = Promise<void>;

export type Engine_Runner_StopContainer_Response = Shared_EngineResponse;

/**
 * Engine - Stream Container Logs.
 *
 * @since 1.3.0
 */
export type Engine_Runner_StreamContainerLogs_Id = string;

export type Engine_Runner_StreamContainerLogs_DestinationPath = string;

export type Engine_Runner_StreamContainerLogs_MaxBytes = number;

export type Engine_Runner_StreamContainerLogs_Until = number;

export type Engine_Runner_StreamContainerLogs_Result_TotalBytes = number;

export type Engine_Runner_StreamContainerLogs_Result_OmittedBytes = number;

export type Engine_Runner_StreamContainerLogs_Result = {
  totalBytes: Engine_Runner_StreamContainerLogs_Result_TotalBytes;
  omittedBytes: Engine_Runner_StreamContainerLogs_Result_OmittedBytes;
};

export type Engine_Runner_StreamContainerLogs_Returns = Promise<Engine_Runner_StreamContainerLogs_Result>;

export type Engine_Runner_StreamContainerLogs_HeadLimit = number;

export type Engine_Runner_StreamContainerLogs_TailLimit = number;

export type Engine_Runner_StreamContainerLogs_TailPath = string;

export type Engine_Runner_StreamContainerLogs_Descriptor = number;

export type Engine_Runner_StreamContainerLogs_OptionalDescriptor = number | undefined;

export type Engine_Runner_StreamContainerLogs_TotalBytes = number;

export type Engine_Runner_StreamContainerLogs_HeadBytes = number;

export type Engine_Runner_StreamContainerLogs_TailBytes = number;

export type Engine_Runner_StreamContainerLogs_StreamMode = 'unknown' | 'raw' | 'multiplexed';

export type Engine_Runner_StreamContainerLogs_Pending = Buffer;

export type Engine_Runner_StreamContainerLogs_FrameRemaining = number;

export type Engine_Runner_StreamContainerLogs_Keep = (data: Buffer) => void;

export type Engine_Runner_StreamContainerLogs_Feed = (chunk: Buffer) => void;

export type Engine_Runner_StreamContainerLogs_Close = (remove: boolean) => void;

export type Engine_Runner_StreamContainerLogs_Offset = number;

export type Engine_Runner_StreamContainerLogs_Take = number;

export type Engine_Runner_StreamContainerLogs_Position = number;

export type Engine_Runner_StreamContainerLogs_Buffer = Buffer;

export type Engine_Runner_StreamContainerLogs_ClientRequest = ClientRequest;

export type Engine_Runner_StreamContainerLogs_ErrorChunks = Buffer[];

export type Engine_Runner_StreamContainerLogs_Succeeded = boolean;

export type Engine_Runner_StreamContainerLogs_OmittedBytes = number;

export type Engine_Runner_StreamContainerLogs_KeptTailBytes = number;

export type Engine_Runner_StreamContainerLogs_RingStart = number;

export type Engine_Runner_StreamContainerLogs_CopyBuffer = Buffer;

export type Engine_Runner_StreamContainerLogs_Copied = number;

export type Engine_Runner_StreamContainerLogs_ReadLength = number;

export type Engine_Runner_StreamContainerLogs_BytesRead = number;

/**
 * Engine - Wait Container.
 *
 * @since 1.3.0
 */
export type Engine_Runner_WaitContainer_Id = string;

export type Engine_Runner_WaitContainer_Condition = 'not-running' | 'next-exit' | 'removed';

export type Engine_Runner_WaitContainer_Returns = Promise<number>;

export type Engine_Runner_WaitContainer_Response = Shared_EngineResponse;
