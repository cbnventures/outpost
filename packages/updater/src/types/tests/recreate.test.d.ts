import type { Mock } from 'vitest';

import type {
  Recreate_RecreateContainer_Container,
  Recreate_RecreateContainer_Dependencies,
  Recreate_RecreateContainer_Options,
  Recreate_RecreateContainer_Outcome,
} from '../recreate.d.ts';
import type {
  Shared_ContainerSummary,
  Shared_Dependencies_FreeDiskBytes,
  Shared_Engine,
} from '../shared.d.ts';

/**
 * Recreate - Create backup fixture.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_CreateBackupFixture_Returns_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_CreateBackupFixture_Returns_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_CreateBackupFixture_Returns = {
  container: Tests_Recreate_CreateBackupFixture_Returns_Container;
  replacement: Tests_Recreate_CreateBackupFixture_Returns_Replacement;
};

export type Tests_Recreate_CreateBackupFixture_Container = Recreate_RecreateContainer_Container;

/**
 * Recreate - Create dependencies.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_CreateDependencies_Returns = Omit<Recreate_RecreateContainer_Dependencies, 'engine' | 'freeDiskBytes'> & {
  engine: Tests_Recreate_FakeEngine;
  freeDiskBytes: Mock<Shared_Dependencies_FreeDiskBytes>;
};

/**
 * Recreate - Fake engine.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_FakeEngine = { [Key in keyof Shared_Engine]-?: Mock<NonNullable<Shared_Engine[Key]>> };

/**
 * Recreate - Fs mocks.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_FsMocks = {
  rmSyncError: Error | undefined;
  writeFileSyncError: Error | undefined;
};

export type Tests_Recreate_FsModule = typeof import('node:fs');

export type Tests_Recreate_FsActualRmSync = Tests_Recreate_FsModule['rmSync'];

export type Tests_Recreate_FsActualWriteFileSync = Tests_Recreate_FsModule['writeFileSync'];

/**
 * Recreate - Inspect container.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_InspectContainer = Shared_Engine['inspectContainer'];

/**
 * Recreate - Outpost self.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_OutpostSelf = Recreate_RecreateContainer_Container;

/**
 * Recreate - Queue backup inspections.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_QueueBackupInspections_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_QueueBackupInspections_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_QueueBackupInspections_Returns = void;

/**
 * Recreate - Record engine events.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecordEngineEvents_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecordEngineEvents_Events = string[];

export type Tests_Recreate_RecordEngineEvents_Returns = void;

export type Tests_Recreate_RecordEngineEvents_HelperCount = number;

export type Tests_Recreate_RecordEngineEvents_Log = string;

/**
 * Recreate - Recreate container - Caps long healthcheck output and logs it on health timeout before rollback.
 *
 * @since 1.2.6
 */
export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Events = string[];

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_CurrentTime = number;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Copies a volume back when a container named like the self-update helper mounts it.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerNamedLikeTheSelfUpdateHelperMountsIt_Result = Awaited<Tests_Recreate_RollBackWithLookAlike_Returns>;

/**
 * Recreate - Recreate container - Copies a volume back when a container with a copied restore-helper label mounts it.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerWithACopiedRestoreHelperLabelMountsIt_Result = Awaited<Tests_Recreate_RollBackWithLookAlike_Returns>;

/**
 * Recreate - Recreate container - Copies a volume back when a container with another restore-helper label value mounts it.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerWithAnotherRestoreHelperLabelValueMountsIt_Result = Awaited<Tests_Recreate_RollBackWithLookAlike_Returns>;

/**
 * Recreate - Recreate container - Copies a volume back when another container starts using it.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_FailedUpdateDirectory = string;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Folder = string;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Events = string[];

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Ignored = Shared_ContainerSummary[];

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Outcome = Recreate_RecreateContainer_Outcome;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Readme = string;

/**
 * Recreate - Recreate container - Copies a volume back when Outpost cannot check who uses it.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_FailedUpdateDirectory = string;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Events = string[];

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Discards volume snapshots without restoring when the replacement never started.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Events = string[];

export type Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Fails before stopping and explains how to clear a dashboard path that is no longer mounted.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Fails before stopping when another container uses a backed-up volume.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Fails before stopping when backup volumes are invalid.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Fails before stopping when restore is not possible.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Options = Recreate_RecreateContainer_Options;

/**
 * Recreate - Recreate container - Fails before stopping when the containers using a backed-up volume cannot be listed.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Fails before stopping when the reserved name exists.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Leftover = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Falls back to a merge restore when the disk fills during the failed update copy.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Folder = string;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Events = string[];

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Falls back to a merge restore when the disk is too full for the failed update copy.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_FailedUpdateDirectory = string;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Folder = string;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Events = string[];

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Falls back to a merge restore when the failed update folder cannot be created.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Events = string[];

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Flags the unwritten recovery note when removing the replacement fails during rollback.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Warnings = string[];

export type Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Frees the reserved name for the next update.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_FirstOutcome = Recreate_RecreateContainer_Outcome;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_SecondOutcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Keeps a copy of the failed update.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_FailedUpdateDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Folder = string;

export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Events = string[];

export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Keeps only the newest three failed update folders for the container.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_FailedUpdateDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Events = string[];

export type Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

/**
 * Recreate - Recreate container - Keeps the previous container recoverable when the restore helper fails.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_VolumeBackupDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Folder = string;

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Events = string[];

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Outcome = Recreate_RecreateContainer_Outcome;

export type Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_StagingFolders = string[];

/**
 * Recreate - Recreate container - Keeps the replacement when staging cleanup fails with rollback disabled.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Warnings = string[];

export type Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Keeps the update when staging cleanup fails after a healthy update.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Warnings = string[];

export type Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Logs the last healthcheck entry before removing an unhealthy replacement.
 *
 * @since 1.2.6
 */
export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Events = string[];

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Names the dashboard setting when a volume chosen there cannot be backed up.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Notes a shortened container log in the readme.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Folder = string;

export type Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Events = string[];

export type Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Notes missing container logs in the readme.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Folder = string;

export type Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Events = string[];

export type Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Preserves staged volume snapshots when restore fails during rollback.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Reports preserved staged volume snapshots when removing the replacement fails during rollback.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Restarts old container when volume snapshot exceeds size cap.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Restarts the old container when staging cleanup fails after a snapshot failure.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Warnings = string[];

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Restarts the old container when the disk fills during the snapshot.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_VolumeBackupDirectory = string;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Warnings = string[];

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Message = string;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Restores exactly when the restore helper finishes before Outpost waits.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Events = string[];

export type Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Finished = Set<string>;

export type Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Restores volume snapshots on rollback.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Events = string[];

export type Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Rolls back when staging cleanup fails after restoring snapshots.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Warnings = string[];

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Rolls back when staging cleanup fails before the replacement started.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Warnings = string[];

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Skips the failed container log when no free space is left above the margin.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Folder = string;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Events = string[];

export type Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Skips the failed update copy over the size cap.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_FailedUpdateDirectory = string;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Folder = string;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Events = string[];

export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Skips the update before stopping when the disk is too full for the volume backup.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_VolumeBackupDirectory = string;

export type Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Snapshots volumes from the label and the dashboard setting together.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Events = string[];

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Snapshots volumes while stopped and cleans staging after healthy update.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Events = string[];

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Still reports preserved snapshots when the recovery note cannot be written.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Warnings = string[];

export type Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Strips ANSI escape sequences and control characters from healthcheck logs without leaking output into detail.
 *
 * @since 1.2.6
 */
export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Events = string[];

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Treats an existing recovery note as written.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_TempDirectory = string;

export type Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Warnings = string[];

export type Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Updates a container named like a built-in object property.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Roll back with look-alike.
 *
 * @since 1.3.0
 */
export type Tests_Recreate_RollBackWithLookAlike_LookAlike = Shared_ContainerSummary;

export type Tests_Recreate_RollBackWithLookAlike_Returns_Outcome = Recreate_RecreateContainer_Outcome;

export type Tests_Recreate_RollBackWithLookAlike_Returns_Events = string[];

export type Tests_Recreate_RollBackWithLookAlike_Returns = Promise<{
  outcome: Tests_Recreate_RollBackWithLookAlike_Returns_Outcome;
  events: Tests_Recreate_RollBackWithLookAlike_Returns_Events;
}>;

export type Tests_Recreate_RollBackWithLookAlike_TempDirectory = string;

export type Tests_Recreate_RollBackWithLookAlike_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RollBackWithLookAlike_Events = string[];

export type Tests_Recreate_RollBackWithLookAlike_Fixture = Tests_Recreate_CreateBackupFixture_Returns;

export type Tests_Recreate_RollBackWithLookAlike_Outcome = Recreate_RecreateContainer_Outcome;
