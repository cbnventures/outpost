import type {
  Dirent,
  StatsFs,
} from 'node:fs';

import type {
  Shared_ContainerInspect,
  Shared_ContainerSummary,
  Shared_Options,
} from './shared.d.ts';

/**
 * Backup - Default Volume Backup Max Mib.
 *
 * @since 1.3.0
 */
export type Backup_DefaultVolumeBackupMaxMib = number;

/**
 * Backup - Volume Backup Max Mib Ceiling.
 *
 * @since 1.3.0
 */
export type Backup_VolumeBackupMaxMibCeiling = number;

/**
 * Backup - Failed Update Prefix.
 *
 * @since 1.3.0
 */
export type Backup_FailedUpdatePrefix = string;

/**
 * Backup - Failed Update Retention.
 *
 * @since 1.3.0
 */
export type Backup_FailedUpdateRetention = number;

/**
 * Backup - Free Space Margin.
 *
 * @since 1.3.0
 */
export type Backup_FreeSpaceMarginMinimumBytes = number;

export type Backup_FreeSpaceMarginRatio = number;

/**
 * Backup - Backup Folder Key.
 *
 * @since 1.3.0
 */
export type Backup_BackupFolderKey_ContainerName = string;

export type Backup_BackupFolderKey_Returns = string;

export type Backup_BackupFolderKey_SafeName = string;

export type Backup_BackupFolderKey_Hash = string;

/**
 * Backup - Free Space Needed.
 *
 * @since 1.3.0
 */
export type Backup_FreeSpaceNeeded_PlannedBytes = number;

export type Backup_FreeSpaceNeeded_Returns = number;

/**
 * Backup - Format Byte Size.
 *
 * @since 1.3.0
 */
export type Backup_FormatByteSize_Bytes = number;

export type Backup_FormatByteSize_Returns = string;

export type Backup_FormatByteSize_Units = string[];

export type Backup_FormatByteSize_Value = number;

export type Backup_FormatByteSize_UnitIndex = number;

/**
 * Backup - Read Free Disk Bytes.
 *
 * @since 1.3.0
 */
export type Backup_ReadFreeDiskBytes_Path = string;

export type Backup_ReadFreeDiskBytes_Returns = number;

export type Backup_ReadFreeDiskBytes_Existing = string;

export type Backup_ReadFreeDiskBytes_Stats = StatsFs;

/**
 * Backup - Volume Backup Staging Prefix.
 *
 * @since 1.3.0
 */
export type Backup_VolumeBackupStagingPrefix = string;

/**
 * Backup - Volume Backup Preserved Marker.
 *
 * @since 1.3.0
 */
export type Backup_VolumeBackupPreservedMarker = string;

/**
 * Backup - Volume Backup Orphan Grace Seconds.
 *
 * @since 1.3.0
 */
export type Backup_VolumeBackupOrphanGraceSeconds = number;

/**
 * Backup - Normalize Mount Path.
 *
 * @since 1.3.0
 */
export type Backup_NormalizeMountPath_MountPath = string;

export type Backup_NormalizeMountPath_Returns = string;

export type Backup_NormalizeMountPath_Trimmed = string;

export type Backup_NormalizeMountPath_Normalized = string;

/**
 * Backup - Chosen Backup Paths.
 *
 * @since 1.3.0
 */
export type Backup_ChosenBackupPaths_Selections = Shared_Options['backupVolumeSelections'];

export type Backup_ChosenBackupPaths_ContainerName = string;

export type Backup_ChosenBackupPaths_Returns = string[];

/**
 * Backup - Parse Backup Volumes Label.
 *
 * @since 1.3.0
 */
export type Backup_ParseBackupVolumesLabel_RawValue = string | undefined;

export type Backup_ParseBackupVolumesLabel_Path = string;

export type Backup_ParseBackupVolumesLabel_Returns = Backup_ParseBackupVolumesLabel_Path[];

export type Backup_ParseBackupVolumesLabel_Paths = Backup_ParseBackupVolumesLabel_Path[];

export type Backup_ParseBackupVolumesLabel_Seen = Set<string>;

export type Backup_ParseBackupVolumesLabel_Normalized = string;

/**
 * Backup - Validate Backup Volumes.
 *
 * @since 1.3.0
 */
export type Backup_ValidateBackupVolumes_RawValue = string | undefined;

export type Backup_ValidateBackupVolumes_Mounts = NonNullable<Shared_ContainerInspect['Mounts']>;

export type Backup_ValidateBackupVolumes_ContainerName = string;

export type Backup_ValidateBackupVolumes_Result_Path = string;

export type Backup_ValidateBackupVolumes_Result_Paths = Backup_ValidateBackupVolumes_Result_Path[];

export type Backup_ValidateBackupVolumes_Result_Error = string | undefined;

export type Backup_ValidateBackupVolumes_Result = {
  paths: Backup_ValidateBackupVolumes_Result_Paths;
  error: Backup_ValidateBackupVolumes_Result_Error;
};

export type Backup_ValidateBackupVolumes_Returns = Backup_ValidateBackupVolumes_Result;

export type Backup_ValidateBackupVolumes_SettingPaths = string[];

export type Backup_ValidateBackupVolumes_Entry_Entry = string;

export type Backup_ValidateBackupVolumes_Entry_Source = string;

export type Backup_ValidateBackupVolumes_Entry = {
  entry: Backup_ValidateBackupVolumes_Entry_Entry;
  source: Backup_ValidateBackupVolumes_Entry_Source;
};

export type Backup_ValidateBackupVolumes_Entries = Backup_ValidateBackupVolumes_Entry[];

export type Backup_ValidateBackupVolumes_EntryValue = string;

export type Backup_ValidateBackupVolumes_Source = string;

export type Backup_ValidateBackupVolumes_Paths = Backup_ValidateBackupVolumes_Result_Path[];

export type Backup_ValidateBackupVolumes_Seen = Set<string>;

export type Backup_ValidateBackupVolumes_MountMap = Map<string, NonNullable<Shared_ContainerInspect['Mounts']>[number]>;

export type Backup_ValidateBackupVolumes_Trimmed = string;

export type Backup_ValidateBackupVolumes_Segments = string[];

export type Backup_ValidateBackupVolumes_Normalized = string;

export type Backup_ValidateBackupVolumes_Mount = NonNullable<Shared_ContainerInspect['Mounts']>[number] | undefined;

export type Backup_ValidateBackupVolumes_MountKind = string;

export type Backup_ValidateBackupVolumes_NestedMount = NonNullable<Shared_ContainerInspect['Mounts']>[number] | undefined;

/**
 * Backup - Prune Failed Update Captures.
 *
 * @since 1.3.0
 */
export type Backup_PruneFailedUpdateCaptures_Directory = string;

export type Backup_PruneFailedUpdateCaptures_ContainerName = string;

export type Backup_PruneFailedUpdateCaptures_Keep = number;

export type Backup_PruneFailedUpdateCaptures_LogWarn = (message: string) => void;

export type Backup_PruneFailedUpdateCaptures_Returns = string[];

export type Backup_PruneFailedUpdateCaptures_Removed = string[];

export type Backup_PruneFailedUpdateCaptures_FolderPrefix = string;

export type Backup_PruneFailedUpdateCaptures_Entries = Dirent[];

export type Backup_PruneFailedUpdateCaptures_ErrorMessage = string;

export type Backup_PruneFailedUpdateCaptures_FolderNames = string[];

export type Backup_PruneFailedUpdateCaptures_Timestamp = string;

export type Backup_PruneFailedUpdateCaptures_FolderPath = string;

/**
 * Backup - Remove Orphaned Volume Backups.
 *
 * @since 1.3.0
 */
export type Backup_RemoveOrphanedVolumeBackups_Options = Pick<Shared_Options, 'volumeBackupDirectory' | 'stopTimeoutSeconds' | 'healthTimeoutSeconds' | 'settleSeconds'>;

export type Backup_RemoveOrphanedVolumeBackups_Dependencies_Now = () => Date;

export type Backup_RemoveOrphanedVolumeBackups_Dependencies_LogInfo = (message: string) => void;

export type Backup_RemoveOrphanedVolumeBackups_Dependencies_LogWarn = (message: string) => void;

export type Backup_RemoveOrphanedVolumeBackups_Dependencies = {
  now: Backup_RemoveOrphanedVolumeBackups_Dependencies_Now;
  logInfo: Backup_RemoveOrphanedVolumeBackups_Dependencies_LogInfo;
  logWarn: Backup_RemoveOrphanedVolumeBackups_Dependencies_LogWarn;
};

export type Backup_RemoveOrphanedVolumeBackups_Returns = string[];

export type Backup_RemoveOrphanedVolumeBackups_Directory = string | undefined;

export type Backup_RemoveOrphanedVolumeBackups_Removed = string[];

export type Backup_RemoveOrphanedVolumeBackups_MinimumAgeMilliseconds = number;

export type Backup_RemoveOrphanedVolumeBackups_NowMilliseconds = number;

export type Backup_RemoveOrphanedVolumeBackups_Entries = Dirent[];

export type Backup_RemoveOrphanedVolumeBackups_ErrorMessage = string;

export type Backup_RemoveOrphanedVolumeBackups_FolderPath = string;

export type Backup_RemoveOrphanedVolumeBackups_AgeMilliseconds = number;

/**
 * Backup - Describe Backup Volume Mounts.
 *
 * @since 1.3.0
 */
export type Backup_DescribeBackupVolumeMounts_Options_ContainerId = string;

export type Backup_DescribeBackupVolumeMounts_Options_Mounts = NonNullable<Shared_ContainerInspect['Mounts']>;

export type Backup_DescribeBackupVolumeMounts_Options_LabelValue = string | undefined;

export type Backup_DescribeBackupVolumeMounts_Options_SettingPaths = string[];

export type Backup_DescribeBackupVolumeMounts_Options_AllContainers = Shared_ContainerSummary[];

export type Backup_DescribeBackupVolumeMounts_Options_OutpostDataVolumes = string[];

export type Backup_DescribeBackupVolumeMounts_Options = {
  containerId: Backup_DescribeBackupVolumeMounts_Options_ContainerId;
  mounts: Backup_DescribeBackupVolumeMounts_Options_Mounts;
  labelValue: Backup_DescribeBackupVolumeMounts_Options_LabelValue;
  settingPaths: Backup_DescribeBackupVolumeMounts_Options_SettingPaths;
  allContainers: Backup_DescribeBackupVolumeMounts_Options_AllContainers;
  outpostDataVolumes: Backup_DescribeBackupVolumeMounts_Options_OutpostDataVolumes;
};

export type Backup_DescribeBackupVolumeMounts_Mount_Path = string;

export type Backup_DescribeBackupVolumeMounts_Mount_VolumeName = string | undefined;

export type Backup_DescribeBackupVolumeMounts_Mount_Eligible = boolean;

export type Backup_DescribeBackupVolumeMounts_Mount_Reason = string | undefined;

export type Backup_DescribeBackupVolumeMounts_Mount_Source = 'label' | 'setting' | undefined;

export type Backup_DescribeBackupVolumeMounts_Mount_Selected = boolean;

export type Backup_DescribeBackupVolumeMounts_Mount = {
  path: Backup_DescribeBackupVolumeMounts_Mount_Path;
  volumeName: Backup_DescribeBackupVolumeMounts_Mount_VolumeName;
  eligible: Backup_DescribeBackupVolumeMounts_Mount_Eligible;
  reason: Backup_DescribeBackupVolumeMounts_Mount_Reason;
  source: Backup_DescribeBackupVolumeMounts_Mount_Source;
  selected: Backup_DescribeBackupVolumeMounts_Mount_Selected;
};

export type Backup_DescribeBackupVolumeMounts_Returns = Backup_DescribeBackupVolumeMounts_Mount[];

export type Backup_DescribeBackupVolumeMounts_LabelPaths = string[];

export type Backup_DescribeBackupVolumeMounts_SettingPaths = string[];

export type Backup_DescribeBackupVolumeMounts_OtherContainers = Shared_ContainerSummary[];

export type Backup_DescribeBackupVolumeMounts_Path = string;

export type Backup_DescribeBackupVolumeMounts_VolumeName = string | undefined;

export type Backup_DescribeBackupVolumeMounts_SharedWith = string[];

export type Backup_DescribeBackupVolumeMounts_Reason = string | undefined;

export type Backup_DescribeBackupVolumeMounts_Source = Backup_DescribeBackupVolumeMounts_Mount_Source;

export type Backup_DescribeBackupVolumeMounts_Described = Backup_DescribeBackupVolumeMounts_Mount[];

export type Backup_DescribeBackupVolumeMounts_MountedPaths = string[];

export type Backup_DescribeBackupVolumeMounts_UnmountedLabelPaths = string[];

export type Backup_DescribeBackupVolumeMounts_UnmountedPaths = string[];
