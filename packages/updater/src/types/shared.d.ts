import type {
  DockerContainerConfig,
  DockerContainerInspect,
  DockerContainerSummary,
  DockerEngine,
  DockerImageInspect,
} from 'outpost-package-docker-engine';
import type { RegistryCredentials } from 'outpost-package-registry';

/**
 * Shared - Container Config.
 *
 * @since 0.0.1
 */
export type Shared_ContainerConfig = DockerContainerConfig;

/**
 * Shared - Container Inspect.
 *
 * @since 0.0.1
 */
export type Shared_ContainerInspect = DockerContainerInspect;

/**
 * Shared - Container Summary.
 *
 * @since 0.0.1
 */
export type Shared_ContainerSummary = DockerContainerSummary;

/**
 * Shared - Image Inspect.
 *
 * @since 0.0.1
 */
export type Shared_ImageInspect = DockerImageInspect;

/**
 * Shared - Engine.
 *
 * @since 0.0.1
 */
export type Shared_Engine = Pick<DockerEngine, 'listContainers' | 'inspectContainer' | 'inspectImage' | 'pullImage' | 'stopContainer' | 'startContainer' | 'renameContainer' | 'removeContainer' | 'createContainer' | 'connectNetwork' | 'removeImage'> & Partial<Pick<DockerEngine, 'getContainerArchive' | 'putContainerArchive' | 'streamContainerLogs' | 'waitContainer'>>;

/**
 * Shared - Label Mode.
 *
 * @since 0.0.1
 */
export type Shared_LabelMode = 'opt-in' | 'opt-out';

/**
 * Shared - Monitor Only Reason.
 *
 * @since 1.3.0
 */
export type Shared_MonitorOnlyReason = 'global' | 'label' | 'database-default';

/**
 * Shared - Monitor Only State.
 *
 * @since 1.3.0
 */
export type Shared_MonitorOnlyState_MonitorOnly = boolean;

export type Shared_MonitorOnlyState_Reason = Shared_MonitorOnlyReason | undefined;

export type Shared_MonitorOnlyState = {
  monitorOnly: Shared_MonitorOnlyState_MonitorOnly;
  reason: Shared_MonitorOnlyState_Reason;
};

/**
 * Shared - Cycle Action.
 *
 * @since 1.1.0
 */
export type Shared_CycleAction = 'check' | 'update';

/**
 * Shared - Result Status.
 *
 * @since 0.0.1
 */
export type Shared_ResultStatus = 'updated' | 'available' | 'held' | 'up-to-date' | 'skipped' | 'rolled-back' | 'kept-unhealthy' | 'failed';

/**
 * Shared - Result.
 *
 * @since 0.0.1
 */
export type Shared_Result_Container = string;

export type Shared_Result_Image = string;

export type Shared_Result_Status = Shared_ResultStatus;

export type Shared_Result_Detail = string;

export type Shared_Result_Summary = string | undefined;

export type Shared_Result = {
  container: Shared_Result_Container;
  image: Shared_Result_Image;
  status: Shared_Result_Status;
  detail: Shared_Result_Detail;
  summary?: Shared_Result_Summary;
};

/**
 * Shared - Report.
 *
 * @since 0.0.1
 */
export type Shared_Report_StartedAt = string;

export type Shared_Report_FinishedAt = string;

export type Shared_Report_Results = Shared_Result[];

export type Shared_Report_Error = string | undefined;

export type Shared_Report = {
  startedAt: Shared_Report_StartedAt;
  finishedAt: Shared_Report_FinishedAt;
  results: Shared_Report_Results;
  error?: Shared_Report_Error;
};

/**
 * Shared - Options.
 *
 * @since 0.0.1
 */
export type Shared_Options_LabelMode = Shared_LabelMode;

export type Shared_Options_MonitorOnly = boolean;

export type Shared_Options_Cleanup = boolean;

export type Shared_Options_StopTimeoutSeconds = number;

export type Shared_Options_HealthTimeoutSeconds = number;

export type Shared_Options_SettleSeconds = number;

export type Shared_Options_SelfId = string | undefined;

export type Shared_Options_VolumeBackupMaxMib = number | undefined;

export type Shared_Options_VolumeBackupDirectory = string | undefined;

export type Shared_Options_FailedUpdateDirectory = string | undefined;

export type Shared_Options_BackupVolumeSelections = Record<string, string[]> | undefined;

export type Shared_Options = {
  labelMode: Shared_Options_LabelMode;
  monitorOnly: Shared_Options_MonitorOnly;
  cleanup: Shared_Options_Cleanup;
  stopTimeoutSeconds: Shared_Options_StopTimeoutSeconds;
  healthTimeoutSeconds: Shared_Options_HealthTimeoutSeconds;
  settleSeconds: Shared_Options_SettleSeconds;
  selfId: Shared_Options_SelfId;
  volumeBackupMaxMib?: Shared_Options_VolumeBackupMaxMib;
  volumeBackupDirectory?: Shared_Options_VolumeBackupDirectory;
  failedUpdateDirectory?: Shared_Options_FailedUpdateDirectory;
  backupVolumeSelections?: Shared_Options_BackupVolumeSelections;
};

/**
 * Shared - Self Update Request.
 *
 * @since 1.0.0
 */
export type Shared_SelfUpdateRequest_Container = Shared_ContainerInspect;

export type Shared_SelfUpdateRequest_NewImageId = string;

export type Shared_SelfUpdateRequest_NewImageReference = string;

export type Shared_SelfUpdateRequest_Reference = string;

export type Shared_SelfUpdateRequest_Results = Shared_Result[];

export type Shared_SelfUpdateRequest_StartedAt = string;

export type Shared_SelfUpdateRequest_BackupVolumes = string[];

export type Shared_SelfUpdateRequest = {
  container: Shared_SelfUpdateRequest_Container;
  newImageId: Shared_SelfUpdateRequest_NewImageId;
  newImageReference: Shared_SelfUpdateRequest_NewImageReference;
  reference: Shared_SelfUpdateRequest_Reference;
  results: Shared_SelfUpdateRequest_Results;
  startedAt: Shared_SelfUpdateRequest_StartedAt;
  backupVolumes?: Shared_SelfUpdateRequest_BackupVolumes;
};

/**
 * Shared - Rejected Image.
 *
 * @since 1.0.3
 */
export type Shared_RejectedImage_ImageId = string;

export type Shared_RejectedImage_RejectedAt = string;

export type Shared_RejectedImage = {
  imageId: Shared_RejectedImage_ImageId;
  rejectedAt: Shared_RejectedImage_RejectedAt;
};

/**
 * Shared - Dependencies.
 *
 * @since 0.0.1
 */
export type Shared_Dependencies_Engine = Shared_Engine;

export type Shared_Dependencies_FetchFunction = (input: string, init: RequestInit) => Promise<Response>;

export type Shared_Dependencies_Sleep = (milliseconds: number) => Promise<void>;

export type Shared_Dependencies_Now = () => Date;

export type Shared_Dependencies_FindCredentials = (registry: string) => RegistryCredentials | undefined;

export type Shared_Dependencies_UpdateSelf = (request: Shared_SelfUpdateRequest) => Promise<Shared_Result>;

export type Shared_Dependencies_FindRejectedImage = (container: string) => Shared_RejectedImage | undefined;

export type Shared_Dependencies_RememberRejectedImage = (container: string, imageId: string) => void;

export type Shared_Dependencies_ForgetRejectedImage = (container: string) => void;

export type Shared_Dependencies_FindImageConfig = (imageId: string) => Shared_ContainerConfig | undefined;

export type Shared_Dependencies_RememberImageConfig = (imageId: string, config: Shared_ContainerConfig) => void;

export type Shared_Dependencies_PruneImageConfigs = () => Promise<void>;

export type Shared_Dependencies_LogWarn = (message: string) => void;

export type Shared_Dependencies_FreeDiskBytes = (path: string) => number;

export type Shared_Dependencies = {
  engine: Shared_Dependencies_Engine;
  fetchFunction: Shared_Dependencies_FetchFunction;
  sleep: Shared_Dependencies_Sleep;
  now: Shared_Dependencies_Now;
  findCredentials: Shared_Dependencies_FindCredentials;
  findRejectedImage: Shared_Dependencies_FindRejectedImage;
  rememberRejectedImage: Shared_Dependencies_RememberRejectedImage;
  forgetRejectedImage: Shared_Dependencies_ForgetRejectedImage;
  findImageConfig?: Shared_Dependencies_FindImageConfig;
  rememberImageConfig?: Shared_Dependencies_RememberImageConfig;
  pruneImageConfigs?: Shared_Dependencies_PruneImageConfigs;
  updateSelf?: Shared_Dependencies_UpdateSelf;
  logWarn?: Shared_Dependencies_LogWarn;
  freeDiskBytes?: Shared_Dependencies_FreeDiskBytes;
};

/**
 * Shared - Create Plan.
 *
 * @since 0.0.1
 */
export type Shared_CreatePlan_Name = string;

export type Shared_CreatePlan_Body = Record<string, unknown>;

export type Shared_CreatePlan_ExtraNetwork_Name = string;

export type Shared_CreatePlan_ExtraNetwork_Endpoint = Record<string, unknown>;

export type Shared_CreatePlan_ExtraNetwork = {
  name: Shared_CreatePlan_ExtraNetwork_Name;
  endpoint: Shared_CreatePlan_ExtraNetwork_Endpoint;
};

export type Shared_CreatePlan_ExtraNetworks = Shared_CreatePlan_ExtraNetwork[];

export type Shared_CreatePlan = {
  name: Shared_CreatePlan_Name;
  body: Shared_CreatePlan_Body;
  extraNetworks: Shared_CreatePlan_ExtraNetworks;
};
