import type {
  Shared_ContainerConfig,
  Shared_ContainerInspect,
  Shared_ContainerSummary,
  Shared_CreatePlan,
  Shared_Dependencies,
  Shared_Engine,
  Shared_ImageInspect,
  Shared_Options,
  Shared_ResultStatus,
} from './shared.d.ts';

/**
 * Recreate.
 *
 * @since 1.2.6
 */
export type Recreate_MaxHealthLogOutputLength = number;

/**
 * Recreate - Format Health Log Diagnostic.
 *
 * @since 1.2.6
 */
export type Recreate_FormatHealthLogDiagnostic_Health = Shared_ContainerInspect['State']['Health'];

export type Recreate_FormatHealthLogDiagnostic_Detail = string;

export type Recreate_FormatHealthLogDiagnostic_LogText = string;

export type Recreate_FormatHealthLogDiagnostic_Diagnostic = {
  detail?: Recreate_FormatHealthLogDiagnostic_Detail;
  log?: Recreate_FormatHealthLogDiagnostic_LogText;
};

export type Recreate_FormatHealthLogDiagnostic_Returns = Recreate_FormatHealthLogDiagnostic_Diagnostic | undefined;

export type Recreate_FormatHealthLogDiagnostic_Log = NonNullable<NonNullable<Shared_ContainerInspect['State']['Health']>['Log']>;

export type Recreate_FormatHealthLogDiagnostic_LastEntry = Recreate_FormatHealthLogDiagnostic_Log[number] | undefined;

export type Recreate_FormatHealthLogDiagnostic_ExitCode = number | undefined;

export type Recreate_FormatHealthLogDiagnostic_RawOutput = string | undefined;

export type Recreate_FormatHealthLogDiagnostic_NormalizedOutput = string;

export type Recreate_FormatHealthLogDiagnostic_CappedOutput = string;

/**
 * Recreate - Sanitize Health Log Output.
 *
 * @since 1.2.6
 */
export type Recreate_SanitizeHealthLogOutput_RawOutput = string;

export type Recreate_SanitizeHealthLogOutput_Returns = string;

export type Recreate_SanitizeHealthLogOutput_Cleaned = string;

export type Recreate_SanitizeHealthLogOutput_Index = number;

export type Recreate_SanitizeHealthLogOutput_Code = number;

export type Recreate_SanitizeHealthLogOutput_OscCode = number;

export type Recreate_SanitizeHealthLogOutput_PendingSpace = boolean;

export type Recreate_SanitizeHealthLogOutput_IsCsi = boolean;

export type Recreate_SanitizeHealthLogOutput_IsOsc = boolean;

export type Recreate_SanitizeHealthLogOutput_IsControlOrSpace = boolean;

/**
 * Recreate - Recreate Container.
 *
 * @since 0.0.1
 */
export type Recreate_RecreateContainer_Container = Shared_ContainerInspect;

export type Recreate_RecreateContainer_ImageConfig = Shared_ContainerConfig | undefined;

export type Recreate_RecreateContainer_Reference = string;

export type Recreate_RecreateContainer_Options = Pick<Shared_Options, 'stopTimeoutSeconds' | 'healthTimeoutSeconds' | 'settleSeconds' | 'volumeBackupMaxMib' | 'volumeBackupDirectory' | 'failedUpdateDirectory'> & Partial<Pick<Shared_Options, 'selfId' | 'backupVolumeSelections'>>;

export type Recreate_RecreateContainer_Dependencies = Pick<Shared_Dependencies, 'engine' | 'sleep' | 'now' | 'logWarn' | 'freeDiskBytes'>;

export type Recreate_RecreateContainer_Rollback = boolean;

export type Recreate_RecreateContainer_Outcome_Status = Shared_ResultStatus;

export type Recreate_RecreateContainer_Outcome_Detail = string;

export type Recreate_RecreateContainer_Outcome_Summary = string | undefined;

export type Recreate_RecreateContainer_Outcome = {
  status: Recreate_RecreateContainer_Outcome_Status;
  detail: Recreate_RecreateContainer_Outcome_Detail;
  summary?: Recreate_RecreateContainer_Outcome_Summary;
};

export type Recreate_RecreateContainer_Returns = Promise<Recreate_RecreateContainer_Outcome>;

export type Recreate_RecreateContainer_Engine = Shared_Engine;

export type Recreate_RecreateContainer_Plan = Shared_CreatePlan;

export type Recreate_RecreateContainer_PreviousName = string;

export type Recreate_RecreateContainer_PreviousContainer = Shared_ContainerInspect | undefined;

export type Recreate_RecreateContainer_PreviousLookupErrorMessage = string;

export type Recreate_RecreateContainer_BackupValidation_Paths = string[];

export type Recreate_RecreateContainer_BackupValidation_Error = string | undefined;

export type Recreate_RecreateContainer_BackupValidation = {
  paths: Recreate_RecreateContainer_BackupValidation_Paths;
  error: Recreate_RecreateContainer_BackupValidation_Error;
};

export type Recreate_RecreateContainer_BackupPaths = string[];

export type Recreate_RecreateContainer_Snapshot_MountPath = string;

export type Recreate_RecreateContainer_Snapshot_ArchiveFile = string;

export type Recreate_RecreateContainer_Snapshot = {
  mountPath: Recreate_RecreateContainer_Snapshot_MountPath;
  archiveFile: Recreate_RecreateContainer_Snapshot_ArchiveFile;
};

export type Recreate_RecreateContainer_Snapshots = Recreate_RecreateContainer_Snapshot[];

export type Recreate_RecreateContainer_StagingDirectory = string | undefined;

export type Recreate_RecreateContainer_BackupBaseDirectory = string;

export type Recreate_RecreateContainer_FolderKey = string;

export type Recreate_RecreateContainer_MaxMib = number;

export type Recreate_RecreateContainer_MaxBytes = number;

export type Recreate_RecreateContainer_TotalSnapshotBytes = number;

export type Recreate_RecreateContainer_SnapshotIndex = number;

export type Recreate_RecreateContainer_ArchiveFile = string;

export type Recreate_RecreateContainer_RemainingBytes = number;

export type Recreate_RecreateContainer_BytesWritten = number;

export type Recreate_RecreateContainer_SnapshotErrorMessage = string;

export type Recreate_RecreateContainer_RestartErrorMessage = string;

export type Recreate_RecreateContainer_SnapshotNoun = 'volume' | 'volumes';

export type Recreate_RecreateContainer_SnapshotNote = string;

export type Recreate_RecreateContainer_ParentPath = string;

export type Recreate_RecreateContainer_RestoreErrorMessage = string;

export type Recreate_RecreateContainer_RestoreNoun = 'snapshot' | 'snapshots';

export type Recreate_RecreateContainer_PreviousHealth = NonNullable<Shared_ContainerInspect['State']['Health']> | undefined;

export type Recreate_RecreateContainer_PreviouslyUnhealthy = boolean;

export type Recreate_RecreateContainer_Renamed = boolean;

export type Recreate_RecreateContainer_ReplacementStarted = boolean;

export type Recreate_RecreateContainer_NewId = string | undefined;

export type Recreate_RecreateContainer_LastHealthDiagnostic = string | undefined;

export type Recreate_RecreateContainer_Created = Shared_ContainerInspect;

export type Recreate_RecreateContainer_InitialRestartCount = number;

export type Recreate_RecreateContainer_HealthNote = string;

export type Recreate_RecreateContainer_ErrorMessage = string;

export type Recreate_RecreateContainer_KeptAt = string;

export type Recreate_RecreateContainer_KeptTimestamp = string;

export type Recreate_RecreateContainer_KeptName = string;

export type Recreate_RecreateContainer_KeepErrorMessage = string;

export type Recreate_RecreateContainer_RollbackMessage = string;

export type Recreate_RecreateContainer_NoteWritten = boolean;

export type Recreate_RecreateContainer_NoteSuffix = string;

export type Recreate_RecreateContainer_RollbackErrorMessage = string;

export type Recreate_RecreateContainer_RestoreHelperImage = string | undefined;

export type Recreate_RecreateContainer_RestoreSelfId = string | undefined;

export type Recreate_RecreateContainer_VolumeNames = Map<string, string>;

export type Recreate_RecreateContainer_OutpostContainer = Shared_ContainerInspect | undefined;

export type Recreate_RecreateContainer_SelfErrorMessage = string;

export type Recreate_RecreateContainer_OutpostDataVolumes = Set<string>;

export type Recreate_RecreateContainer_HoldingMount = NonNullable<Shared_ContainerInspect['Mounts']>[number] | undefined;

export type Recreate_RecreateContainer_MountDestination = string;

export type Recreate_RecreateContainer_VolumeName = string;

export type Recreate_RecreateContainer_OtherContainers = Shared_ContainerSummary[];

export type Recreate_RecreateContainer_ListErrorMessage = string;

export type Recreate_RecreateContainer_SharedWith = string[];

export type Recreate_RecreateContainer_BackupLabelValue = string | undefined;

export type Recreate_RecreateContainer_LabelBackupPaths = string[];

export type Recreate_RecreateContainer_PathSource = string;

export type Recreate_RecreateContainer_NewImageId = string | undefined;

export type Recreate_RecreateContainer_RollbackSummary = string | undefined;

export type Recreate_RecreateContainer_Capture = Recreate_FailedUpdateCapture | undefined;

export type Recreate_RecreateContainer_ReadmeOutcome = string;

export type Recreate_RecreateContainer_RestoreNeeded = boolean;

export type Recreate_RecreateContainer_BackupMount = NonNullable<Shared_ContainerInspect['Mounts']>[number] | undefined;

export type Recreate_RecreateContainer_KeptDirectory = string | undefined;

export type Recreate_RecreateContainer_ExactRestoreImage = string | undefined;

export type Recreate_RecreateContainer_CaptureTimestamp = string;

export type Recreate_RecreateContainer_StagingNote = string;

export type Recreate_RecreateContainer_CopyNote = string;

export type Recreate_RecreateContainer_RestoreIndex = number;

export type Recreate_RecreateContainer_MergedPaths = string[];

export type Recreate_RecreateContainer_MergeReasons = string[];

export type Recreate_RecreateContainer_RestoreHelperIds = string[];

export type Recreate_RecreateContainer_MergeReason = Awaited<Recreate_FindVolumeUser_Returns>;

export type Recreate_RecreateContainer_Emptied = boolean;

export type Recreate_RecreateContainer_MergedPronoun = 'it' | 'them';

export type Recreate_RecreateContainer_MergedSnapshotNote = 'That snapshot was' | 'Those snapshots were';

export type Recreate_RecreateContainer_CaptureProblem = string;

export type Recreate_RecreateContainer_ReadmeNote = string;

export type Recreate_RecreateContainer_Timeline = Recreate_Timeline;

export type Recreate_RecreateContainer_RecordEvent = (event: string) => void;

export type Recreate_RecreateContainer_FailedAt = number;

export type Recreate_RecreateContainer_HealthStatus = string;

export type Recreate_RecreateContainer_SnapshotDirectory = string;

export type Recreate_RecreateContainer_NeededBytes = number;

export type Recreate_RecreateContainer_FreeBytes = number | undefined;

export type Recreate_RecreateContainer_FreeSpaceErrorMessage = string;

/**
 * Recreate - Timeline.
 *
 * @since 1.3.0
 */
export type Recreate_TimelineEntry_At = string;

export type Recreate_TimelineEntry_Event = string;

export type Recreate_TimelineEntry = {
  at: Recreate_TimelineEntry_At;
  event: Recreate_TimelineEntry_Event;
};

export type Recreate_Timeline = Recreate_TimelineEntry[];

/**
 * Recreate - Failed Update Capture.
 *
 * @since 1.3.0
 */
export type Recreate_FailedUpdateFacts_ContainerName = string;

export type Recreate_FailedUpdateFacts_FolderKey = string;

export type Recreate_FailedUpdateFacts_OldImage = string;

export type Recreate_FailedUpdateFacts_OldImageId = string;

export type Recreate_FailedUpdateFacts_NewImage = string;

export type Recreate_FailedUpdateFacts_NewImageId = string;

export type Recreate_FailedUpdateFacts_Reason = string;

export type Recreate_FailedUpdateFacts_HealthDetails = string | undefined;

export type Recreate_FailedUpdateFacts_MaxMib = number;

export type Recreate_FailedUpdateFacts_FailedAt = number;

export type Recreate_FailedUpdateFacts_Timeline = Recreate_Timeline;

export type Recreate_FailedUpdateFacts = {
  containerName: Recreate_FailedUpdateFacts_ContainerName;
  folderKey: Recreate_FailedUpdateFacts_FolderKey;
  oldImage: Recreate_FailedUpdateFacts_OldImage;
  oldImageId: Recreate_FailedUpdateFacts_OldImageId;
  newImage: Recreate_FailedUpdateFacts_NewImage;
  newImageId: Recreate_FailedUpdateFacts_NewImageId;
  reason: Recreate_FailedUpdateFacts_Reason;
  healthDetails: Recreate_FailedUpdateFacts_HealthDetails;
  maxMib: Recreate_FailedUpdateFacts_MaxMib;
  failedAt: Recreate_FailedUpdateFacts_FailedAt;
  timeline: Recreate_FailedUpdateFacts_Timeline;
};

export type Recreate_FailedUpdateCapture_CapturedAt = string;

export type Recreate_FailedUpdateCapture_Timestamp = string;

export type Recreate_FailedUpdateCapture_Directory = string | undefined;

export type Recreate_FailedUpdateCapture_Saved = boolean;

export type Recreate_FailedUpdateCapture_Problem = string | undefined;

export type Recreate_FailedUpdateCapture_Archive_MountPath = string;

export type Recreate_FailedUpdateCapture_Archive_FileName = string;

export type Recreate_FailedUpdateCapture_Archive = {
  mountPath: Recreate_FailedUpdateCapture_Archive_MountPath;
  fileName: Recreate_FailedUpdateCapture_Archive_FileName;
};

export type Recreate_FailedUpdateCapture_Archives = Recreate_FailedUpdateCapture_Archive[];

export type Recreate_FailedUpdateCapture_LogNote = string;

export type Recreate_FailedUpdateCapture_OldDigest = string;

export type Recreate_FailedUpdateCapture_NewDigest = string;

export type Recreate_FailedUpdateCapture = Recreate_FailedUpdateFacts & {
  capturedAt: Recreate_FailedUpdateCapture_CapturedAt;
  timestamp: Recreate_FailedUpdateCapture_Timestamp;
  directory: Recreate_FailedUpdateCapture_Directory;
  saved: Recreate_FailedUpdateCapture_Saved;
  problem: Recreate_FailedUpdateCapture_Problem;
  archives: Recreate_FailedUpdateCapture_Archives;
  logNote: Recreate_FailedUpdateCapture_LogNote;
  oldDigest: Recreate_FailedUpdateCapture_OldDigest;
  newDigest: Recreate_FailedUpdateCapture_NewDigest;
};

/**
 * Recreate - Restore Helper Target.
 *
 * @since 1.3.0
 */
export type Recreate_RestoreHelperTarget = string;

/**
 * Recreate - Capture Failed Update.
 *
 * @since 1.3.0
 */
export type Recreate_CaptureFailedUpdate_Id = string;

export type Recreate_CaptureFailedUpdate_MountPaths = string[];

export type Recreate_CaptureFailedUpdate_Facts = Recreate_FailedUpdateFacts;

export type Recreate_CaptureFailedUpdate_Options = Pick<Shared_Options, 'stopTimeoutSeconds' | 'failedUpdateDirectory'>;

export type Recreate_CaptureFailedUpdate_Dependencies = Pick<Shared_Dependencies, 'engine' | 'now' | 'logWarn' | 'freeDiskBytes'>;

export type Recreate_CaptureFailedUpdate_NeededBytes = number;

export type Recreate_CaptureFailedUpdate_FreeBytes = number | undefined;

export type Recreate_CaptureFailedUpdate_EnoughSpace = boolean;

export type Recreate_CaptureFailedUpdate_LogBudget = number;

export type Recreate_CaptureFailedUpdate_Returns = Promise<Recreate_FailedUpdateCapture>;

export type Recreate_CaptureFailedUpdate_Engine = Shared_Engine;

export type Recreate_CaptureFailedUpdate_CapturedAt = string;

export type Recreate_CaptureFailedUpdate_Timestamp = string;

export type Recreate_CaptureFailedUpdate_BaseDirectory = string | undefined;

export type Recreate_CaptureFailedUpdate_Capture = Recreate_FailedUpdateCapture;

export type Recreate_CaptureFailedUpdate_ErrorMessage = string;

export type Recreate_CaptureFailedUpdate_Directory = string;

export type Recreate_CaptureFailedUpdate_MaxBytes = number;

export type Recreate_CaptureFailedUpdate_TotalBytes = number;

export type Recreate_CaptureFailedUpdate_LogResult = Awaited<ReturnType<NonNullable<Shared_Engine['streamContainerLogs']>>>;

export type Recreate_CaptureFailedUpdate_LogBytesNote = string;

export type Recreate_CaptureFailedUpdate_ShortenedNote = string;

export type Recreate_CaptureFailedUpdate_ArchiveIndex = number;

export type Recreate_CaptureFailedUpdate_ArchiveBytes = number;

export type Recreate_CaptureFailedUpdate_FileName = string;

export type Recreate_CaptureFailedUpdate_RecordEvent = (event: string) => void;

/**
 * Recreate - Empty Volume.
 *
 * @since 1.3.0
 */
export type Recreate_EmptyVolume_VolumeName = string;

export type Recreate_EmptyVolume_HelperImage = string;

export type Recreate_EmptyVolume_HelperName = string;

export type Recreate_EmptyVolume_ContainerName = string;

export type Recreate_EmptyVolume_HelperIds = string[];

export type Recreate_EmptyVolume_Dependencies = Pick<Shared_Dependencies, 'engine' | 'logWarn'>;

export type Recreate_EmptyVolume_Returns = Promise<void>;

export type Recreate_EmptyVolume_Engine = Shared_Engine;

export type Recreate_EmptyVolume_HelperId = string;

export type Recreate_EmptyVolume_ExitCode = number;

export type Recreate_EmptyVolume_ErrorMessage = string;

/**
 * Recreate - Find Volume User.
 *
 * @since 1.3.0
 */
export type Recreate_FindVolumeUser_VolumeName = string;

export type Recreate_FindVolumeUser_ExcludedIds = (string | undefined)[];

export type Recreate_FindVolumeUser_Engine = Shared_Engine;

export type Recreate_FindVolumeUser_Reason = {
  reason: string;
  event: string;
};

export type Recreate_FindVolumeUser_Returns = Promise<Recreate_FindVolumeUser_Reason | undefined>;

export type Recreate_FindVolumeUser_Listed = Shared_ContainerSummary[];

export type Recreate_FindVolumeUser_ErrorMessage = string;

export type Recreate_FindVolumeUser_Users = string[];

/**
 * Recreate - Find Repo Digest.
 *
 * @since 1.3.0
 */
export type Recreate_FindRepoDigest_ImageId = string;

export type Recreate_FindRepoDigest_Engine = Shared_Engine;

export type Recreate_FindRepoDigest_Returns = Promise<string>;

export type Recreate_FindRepoDigest_Image = Shared_ImageInspect | undefined;

/**
 * Recreate - Write Failed Update Readme.
 *
 * @since 1.3.0
 */
export type Recreate_WriteFailedUpdateReadme_Capture = Recreate_FailedUpdateCapture | undefined;

export type Recreate_WriteFailedUpdateReadme_Outcome = string;

export type Recreate_WriteFailedUpdateReadme_Dependencies = Pick<Shared_Dependencies, 'logWarn'>;

export type Recreate_WriteFailedUpdateReadme_Returns = void;

export type Recreate_WriteFailedUpdateReadme_Directory = string;

export type Recreate_WriteFailedUpdateReadme_FirstArchive = Recreate_FailedUpdateCapture_Archive | undefined;

export type Recreate_WriteFailedUpdateReadme_ContentLines = string[];

export type Recreate_WriteFailedUpdateReadme_Lines = string[];

export type Recreate_WriteFailedUpdateReadme_TimelineLines = string[];

export type Recreate_WriteFailedUpdateReadme_ErrorMessage = string;

/**
 * Recreate - Preserve Staging Directory.
 *
 * @since 1.3.0
 */
export type Recreate_PreserveStagingDirectory_Directory = string;

export type Recreate_PreserveStagingDirectory_Dependencies = Pick<Shared_Dependencies, 'logWarn'>;

export type Recreate_PreserveStagingDirectory_Returns = boolean;

export type Recreate_PreserveStagingDirectory_ErrorMessage = string;

/**
 * Recreate - Remove Staging Directory.
 *
 * @since 1.3.0
 */
export type Recreate_RemoveStagingDirectory_Directory = string;

export type Recreate_RemoveStagingDirectory_Dependencies = Pick<Shared_Dependencies, 'logWarn'>;

export type Recreate_RemoveStagingDirectory_Returns = void;

export type Recreate_RemoveStagingDirectory_ErrorMessage = string;

/**
 * Recreate - First Health Answer Seconds.
 *
 * @since 1.0.4
 */
export type Recreate_FirstHealthAnswerSeconds_Healthcheck = NonNullable<Shared_ContainerInspect['Config']['Healthcheck']> | undefined;

export type Recreate_FirstHealthAnswerSeconds_Returns = number;

export type Recreate_FirstHealthAnswerSeconds_Interval = number;

export type Recreate_FirstHealthAnswerSeconds_StartPeriod = number;

/**
 * Recreate - Wait Until Healthy.
 *
 * @since 0.0.1
 */
export type Recreate_WaitUntilHealthy_Id = string;

export type Recreate_WaitUntilHealthy_InitialRestartCount = number;

export type Recreate_WaitUntilHealthy_PreviouslyUnhealthy = boolean;

export type Recreate_WaitUntilHealthy_Options = Pick<Shared_Options, 'healthTimeoutSeconds' | 'settleSeconds'>;

export type Recreate_WaitUntilHealthy_Dependencies = Pick<Shared_Dependencies, 'engine' | 'sleep' | 'now'>;

export type Recreate_WaitUntilHealthy_OnHealthDiagnostic = (diagnostic: string) => void;

export type Recreate_WaitUntilHealthy_OnPoll = (summary: string) => void;

export type Recreate_WaitUntilHealthy_Returns = Promise<Recreate_WaitUntilHealthy_HealthNote>;

export type Recreate_WaitUntilHealthy_Deadline = number;

export type Recreate_WaitUntilHealthy_SettleDeadline = number;

export type Recreate_WaitUntilHealthy_Poll = () => Promise<Recreate_WaitUntilHealthy_HealthNote>;

export type Recreate_WaitUntilHealthy_Inspected = Shared_ContainerInspect;

export type Recreate_WaitUntilHealthy_RestartCount = number;

export type Recreate_WaitUntilHealthy_HealthStatus = string | undefined;

export type Recreate_WaitUntilHealthy_HealthNote = string;

export type Recreate_WaitUntilHealthy_FirstAnswerSeconds = number;

export type Recreate_WaitUntilHealthy_SlowHealthcheck = boolean;

export type Recreate_WaitUntilHealthy_HealthDiagnostic = Recreate_FormatHealthLogDiagnostic_Returns;

export type Recreate_WaitUntilHealthy_TimeoutDiagnostic = Recreate_FormatHealthLogDiagnostic_Returns;
