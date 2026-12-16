import type {
  Backup_PruneFailedUpdateCaptures_Returns,
  Backup_RemoveOrphanedVolumeBackups_Options,
  Backup_RemoveOrphanedVolumeBackups_Returns,
} from '../backup.d.ts';
import type { Shared_ContainerInspect } from '../shared.d.ts';

/**
 * Backup - Describe backup volume mounts - Marks eligible volumes, explains ineligible mounts, and locks label paths.
 *
 * @since 1.3.0
 */
export type Tests_Backup_DescribeBackupVolumeMounts_MarksEligibleVolumesExplainsIneligibleMountsAndLocksLabelPaths_Mounts = NonNullable<Shared_ContainerInspect['Mounts']>;

/**
 * Backup - Fs mocks.
 *
 * @since 1.3.0
 */
export type Tests_Backup_FsMocks = {
  rmSyncError: Error | undefined;
};

export type Tests_Backup_FsModule = typeof import('node:fs');

export type Tests_Backup_FsActualRmSync = Tests_Backup_FsModule['rmSync'];

/**
 * Backup.
 *
 * @since 1.3.0
 */
export type Tests_Backup_Mounts = NonNullable<Shared_ContainerInspect['Mounts']>;

/**
 * Backup - Prune failed update captures - Keeps the newest folders of one container and leaves other containers and unrelated entries alone.
 *
 * @since 1.3.0
 */
export type Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_TempDirectory = string;

export type Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_Warnings = string[];

export type Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_Removed = Backup_PruneFailedUpdateCaptures_Returns;

/**
 * Backup - Prune failed update captures - Leaves the folders of another container whose name differs only in punctuation.
 *
 * @since 1.3.0
 */
export type Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_TempDirectory = string;

export type Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_Warnings = string[];

export type Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_Removed = Backup_PruneFailedUpdateCaptures_Returns;

/**
 * Backup - Prune failed update captures - Logs a warning instead of throwing when a folder cannot be removed or the directory cannot be read.
 *
 * @since 1.3.0
 */
export type Tests_Backup_PruneFailedUpdateCaptures_LogsAWarningInsteadOfThrowingWhenAFolderCannotBeRemovedOrTheDirectoryCannotBeRead_TempDirectory = string;

export type Tests_Backup_PruneFailedUpdateCaptures_LogsAWarningInsteadOfThrowingWhenAFolderCannotBeRemovedOrTheDirectoryCannotBeRead_Warnings = string[];

/**
 * Backup - Read free disk bytes - Reads the free space of the nearest folder that exists.
 *
 * @since 1.3.0
 */
export type Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_TempDirectory = string;

export type Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_Existing = number;

export type Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_Missing = number;

/**
 * Backup - Remove orphaned volume backups - Does nothing when the staging directory is not set or does not exist yet.
 *
 * @since 1.3.0
 */
export type Tests_Backup_RemoveOrphanedVolumeBackups_DoesNothingWhenTheStagingDirectoryIsNotSetOrDoesNotExistYet_TempDirectory = string;

export type Tests_Backup_RemoveOrphanedVolumeBackups_DoesNothingWhenTheStagingDirectoryIsNotSetOrDoesNotExistYet_Warnings = string[];

/**
 * Backup - Remove orphaned volume backups - Logs a warning and keeps going when a staging folder cannot be removed.
 *
 * @since 1.3.0
 */
export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_TempDirectory = string;

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Now = Date;

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Old = Date;

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Infos = string[];

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Warnings = string[];

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Options = Backup_RemoveOrphanedVolumeBackups_Options;

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Removed = Backup_RemoveOrphanedVolumeBackups_Returns;

/**
 * Backup - Remove orphaned volume backups - Logs a warning instead of throwing when the staging directory cannot be read.
 *
 * @since 1.3.0
 */
export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningInsteadOfThrowingWhenTheStagingDirectoryCannotBeRead_TempDirectory = string;

export type Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningInsteadOfThrowingWhenTheStagingDirectoryCannotBeRead_Warnings = string[];

/**
 * Backup - Remove orphaned volume backups - Removes old staging folders, keeps recent, preserved, failed-update, and unrelated entries, and logs each removal.
 *
 * @since 1.3.0
 */
export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_TempDirectory = string;

export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Now = Date;

export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Old = Date;

export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Infos = string[];

export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Warnings = string[];

export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Options = Backup_RemoveOrphanedVolumeBackups_Options;

export type Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Removed = Backup_RemoveOrphanedVolumeBackups_Returns;
