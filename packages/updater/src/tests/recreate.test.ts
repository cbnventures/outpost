import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { recreateContainer } from '../recreate.js';

import type {
  Tests_Recreate_CreateBackupFixture_Container,
  Tests_Recreate_CreateBackupFixture_Returns,
  Tests_Recreate_CreateDependencies_Returns,
  Tests_Recreate_FsActualRmSync,
  Tests_Recreate_FsActualWriteFileSync,
  Tests_Recreate_FsMocks,
  Tests_Recreate_FsModule,
  Tests_Recreate_InspectContainer,
  Tests_Recreate_OutpostSelf,
  Tests_Recreate_QueueBackupInspections_Dependencies,
  Tests_Recreate_QueueBackupInspections_Fixture,
  Tests_Recreate_QueueBackupInspections_Returns,
  Tests_Recreate_RecordEngineEvents_Dependencies,
  Tests_Recreate_RecordEngineEvents_Events,
  Tests_Recreate_RecordEngineEvents_HelperCount,
  Tests_Recreate_RecordEngineEvents_Log,
  Tests_Recreate_RecordEngineEvents_Returns,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Container,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_CurrentTime,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Dependencies,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Events,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Outcome,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Replacement,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerNamedLikeTheSelfUpdateHelperMountsIt_Result,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerWithACopiedRestoreHelperLabelMountsIt_Result,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerWithAnotherRestoreHelperLabelValueMountsIt_Result,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Dependencies,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Events,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_FailedUpdateDirectory,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Fixture,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Folder,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Ignored,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Outcome,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Readme,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_TempDirectory,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Dependencies,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Events,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_FailedUpdateDirectory,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Fixture,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Outcome,
  Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_TempDirectory,
  Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Container,
  Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Dependencies,
  Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Events,
  Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Outcome,
  Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_TempDirectory,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Container,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Outcome,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Fixture,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Outcome,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Container,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Outcome,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Container,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Fixture,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Options,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Fixture,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Outcome,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Leftover,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Outcome,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Dependencies,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Events,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Fixture,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Folder,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Outcome,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_TempDirectory,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Dependencies,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Events,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_FailedUpdateDirectory,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Fixture,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Folder,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Outcome,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_TempDirectory,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Dependencies,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Events,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Fixture,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Outcome,
  Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_TempDirectory,
  Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Container,
  Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Dependencies,
  Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Outcome,
  Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Replacement,
  Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_TempDirectory,
  Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Warnings,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Container,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Dependencies,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_FirstOutcome,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Replacement,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_SecondOutcome,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Dependencies,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Events,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_FailedUpdateDirectory,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Fixture,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Folder,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Outcome,
  Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_TempDirectory,
  Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Dependencies,
  Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Events,
  Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_FailedUpdateDirectory,
  Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Fixture,
  Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_TempDirectory,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Dependencies,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Events,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Fixture,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Folder,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Outcome,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_StagingFolders,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_TempDirectory,
  Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_VolumeBackupDirectory,
  Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Container,
  Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Dependencies,
  Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Outcome,
  Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Replacement,
  Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_TempDirectory,
  Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Warnings,
  Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Container,
  Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Dependencies,
  Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Outcome,
  Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Replacement,
  Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_TempDirectory,
  Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Warnings,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Container,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Dependencies,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Events,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Outcome,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Replacement,
  Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Container,
  Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Dependencies,
  Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Fixture,
  Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Outcome,
  Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Dependencies,
  Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Events,
  Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Fixture,
  Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Folder,
  Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Outcome,
  Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_TempDirectory,
  Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Dependencies,
  Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Events,
  Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Fixture,
  Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Folder,
  Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Outcome,
  Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_TempDirectory,
  Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Container,
  Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Dependencies,
  Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Outcome,
  Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Replacement,
  Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_TempDirectory,
  Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Container,
  Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Dependencies,
  Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Outcome,
  Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Replacement,
  Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_TempDirectory,
  Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Container,
  Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Dependencies,
  Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Outcome,
  Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_TempDirectory,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Container,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Dependencies,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Outcome,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_TempDirectory,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Warnings,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Dependencies,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Fixture,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Message,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Outcome,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_TempDirectory,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_VolumeBackupDirectory,
  Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Warnings,
  Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Dependencies,
  Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Events,
  Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Finished,
  Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Fixture,
  Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Outcome,
  Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_TempDirectory,
  Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Container,
  Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Dependencies,
  Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Events,
  Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Outcome,
  Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Replacement,
  Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_TempDirectory,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Container,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Dependencies,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Outcome,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Replacement,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_TempDirectory,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Warnings,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Container,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Dependencies,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Outcome,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_TempDirectory,
  Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Warnings,
  Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Dependencies,
  Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Events,
  Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Fixture,
  Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Folder,
  Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Outcome,
  Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_TempDirectory,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Dependencies,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Events,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_FailedUpdateDirectory,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Fixture,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Folder,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Outcome,
  Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_TempDirectory,
  Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Dependencies,
  Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Fixture,
  Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Outcome,
  Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_TempDirectory,
  Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_VolumeBackupDirectory,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Container,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Dependencies,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Events,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Outcome,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Replacement,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_TempDirectory,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Container,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Dependencies,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Events,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Outcome,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Replacement,
  Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_TempDirectory,
  Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Container,
  Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Dependencies,
  Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Outcome,
  Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Replacement,
  Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_TempDirectory,
  Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Warnings,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Container,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Dependencies,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Events,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Outcome,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Replacement,
  Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Container,
  Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Dependencies,
  Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Outcome,
  Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Replacement,
  Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_TempDirectory,
  Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Warnings,
  Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Container,
  Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Dependencies,
  Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Outcome,
  Tests_Recreate_RollBackWithLookAlike_Dependencies,
  Tests_Recreate_RollBackWithLookAlike_Events,
  Tests_Recreate_RollBackWithLookAlike_Fixture,
  Tests_Recreate_RollBackWithLookAlike_LookAlike,
  Tests_Recreate_RollBackWithLookAlike_Outcome,
  Tests_Recreate_RollBackWithLookAlike_Returns,
  Tests_Recreate_RollBackWithLookAlike_TempDirectory,
} from '../types/tests/recreate.test.d.ts';

/**
 * Recreate - Fs Mocks.
 *
 * Lets a test make staging-directory removal throw while every other
 * file-system call, including test cleanup, uses the real module.
 *
 * @since 1.3.0
 */
const fsMocks: Tests_Recreate_FsMocks = vi.hoisted(() => ({
  rmSyncError: undefined,
  writeFileSyncError: undefined,
}));

vi.mock('node:fs', async (importOriginal) => {
  const actual: Tests_Recreate_FsModule = await importOriginal<Tests_Recreate_FsModule>();
  const actualRmSync: Tests_Recreate_FsActualRmSync = actual['rmSync'];
  const actualWriteFileSync: Tests_Recreate_FsActualWriteFileSync = actual['writeFileSync'];

  return {
    ...actual,
    rmSync: vi.fn<Tests_Recreate_FsModule['rmSync']>((path, options) => {
      if (fsMocks['rmSyncError'] !== undefined && String(path).includes('outpost-volbackup-') === true) {
        throw fsMocks['rmSyncError'];
      }

      actualRmSync(path, options);

      return;
    }),
    writeFileSync: vi.fn<Tests_Recreate_FsModule['writeFileSync']>((file, data, options) => {
      if (fsMocks['writeFileSyncError'] !== undefined && String(file).endsWith('PRESERVED.txt') === true) {
        throw fsMocks['writeFileSyncError'];
      }

      actualWriteFileSync(file, data, options);

      return;
    }),
  };
});

/**
 * Recreate - Create Dependencies.
 *
 * Builds a fully mocked Engine boundary for exercising the container swap.
 * Each test supplies the ordered inspect answers for its Docker scenario.
 *
 * @returns {Tests_Recreate_CreateDependencies_Returns}
 *
 * @since 1.1.0
 */
function createDependencies(): Tests_Recreate_CreateDependencies_Returns {
  return {
    engine: {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      getContainerArchive: vi.fn(async () => 0),
      inspectContainer: vi.fn<Tests_Recreate_InspectContainer>(),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => []),
      pullImage: vi.fn(async () => undefined),
      putContainerArchive: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
      streamContainerLogs: vi.fn(async () => ({
        totalBytes: 0,
        omittedBytes: 0,
      })),
      waitContainer: vi.fn(async () => 0),
    },
    freeDiskBytes: vi.fn(() => 4 * 1024 * 1024 * 1024 * 1024),
    now: () => new Date('2026-10-24T00:00:00.000Z'),
    sleep: vi.fn(async () => undefined),
  };
}

/**
 * Recreate - Outpost Self.
 *
 * Outpost's own container as Docker reports it. Its image runs the
 * short-lived helper that empties a volume before an exact restore.
 *
 * @since 1.3.0
 */
const outpostSelf: Tests_Recreate_OutpostSelf = {
  Id: 'outpost-id',
  Name: '/outpost',
  Image: 'sha256:outpost',
  Config: { Image: 'cbnventures/outpost:latest' },
  HostConfig: { NetworkMode: 'bridge' },
  NetworkSettings: { Networks: { bridge: {} } },
  Mounts: [{
    Type: 'volume',
    Name: 'outpost-config',
    Destination: '/config',
    RW: true,
  }],
  State: {
    Running: true,
    Status: 'running',
  },
};

/**
 * Recreate - Create Backup Fixture.
 *
 * Builds a container that backs up two Docker volumes and a replacement
 * whose healthcheck fails, so the update rolls back.
 *
 * @returns {Tests_Recreate_CreateBackupFixture_Returns}
 *
 * @since 1.3.0
 */
function createBackupFixture(): Tests_Recreate_CreateBackupFixture_Returns {
  const container: Tests_Recreate_CreateBackupFixture_Container = {
    Id: 'old-id',
    Name: '/web',
    Image: 'sha256:old',
    Config: {
      Image: 'nginx:1',
      Labels: { 'io.cbnventures.outpost.backup-volumes': '/config,/var/lib/app/data' },
    },
    HostConfig: {
      AutoRemove: false,
      NetworkMode: 'bridge',
    },
    Mounts: [
      {
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      },
      {
        Type: 'volume',
        Name: 'web-data',
        Destination: '/var/lib/app/data',
        RW: true,
      },
    ],
    NetworkSettings: { Networks: { bridge: {} } },
    RestartCount: 0,
    State: {
      Running: true,
      Status: 'running',
    },
  };

  return {
    container,
    replacement: {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: {
        ...container['Config'],
        Image: 'nginx:2',
      },
      State: {
        Health: {
          Status: 'unhealthy',
          Log: [{
            ExitCode: 1,
            Output: 'migration failed',
          }],
        },
        Running: true,
        Status: 'running',
      },
    },
  };
}

/**
 * Recreate - Record Engine Events.
 *
 * Makes every engine call that changes a container append a short event,
 * writes fake archive files, and numbers the restore helpers it creates.
 *
 * @param {Tests_Recreate_RecordEngineEvents_Dependencies} dependencies - Dependencies.
 * @param {Tests_Recreate_RecordEngineEvents_Events}       events       - Events.
 *
 * @returns {Tests_Recreate_RecordEngineEvents_Returns}
 *
 * @since 1.3.0
 */
function recordEngineEvents(dependencies: Tests_Recreate_RecordEngineEvents_Dependencies, events: Tests_Recreate_RecordEngineEvents_Events): Tests_Recreate_RecordEngineEvents_Returns {
  let helperCount: Tests_Recreate_RecordEngineEvents_HelperCount = 0;

  dependencies['engine']['stopContainer'].mockImplementation(async (id) => {
    events.push(`stop:${id}`);

    return;
  });

  dependencies['engine']['getContainerArchive'].mockImplementation(async (id, containerPath, destinationPath) => {
    events.push(`archive:${id}:${containerPath}`);

    writeFileSync(destinationPath, `${id}:${containerPath}`, { mode: parseInt('600', 8) });

    return 9;
  });

  dependencies['engine']['streamContainerLogs'].mockImplementation(async (id, destinationPath, maxBytes, until) => {
    const log: Tests_Recreate_RecordEngineEvents_Log = [
      '2026-10-24T00:00:00Z booting',
      '2026-10-24T00:00:00Z migration failed',
      '',
    ].join('\n');

    events.push(`logs:${id}:${String(maxBytes)}:${String(until)}`);

    writeFileSync(destinationPath, log, {
      flag: 'wx',
      mode: parseInt('600', 8),
    });

    return {
      totalBytes: Buffer.byteLength(log),
      omittedBytes: 0,
    };
  });

  dependencies['engine']['renameContainer'].mockImplementation(async (id, name) => {
    events.push(`rename:${id}:${name}`);

    return;
  });

  dependencies['engine']['createContainer'].mockImplementation(async (name) => {
    events.push(`create:${name}`);

    if (name.includes('-outpost-restore-') === true) {
      helperCount += 1;

      return `helper-${String(helperCount)}`;
    }

    return 'new-id';
  });

  dependencies['engine']['startContainer'].mockImplementation(async (id) => {
    events.push(`start:${id}`);

    return;
  });

  dependencies['engine']['waitContainer'].mockImplementation(async (id, condition) => {
    events.push(`wait:${id}:${condition}`);

    return 0;
  });

  dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
    events.push(`remove:${id}`);

    return;
  });

  dependencies['engine']['putContainerArchive'].mockImplementation(async (id, parentPath) => {
    events.push(`restore:${id}:${parentPath}`);

    return;
  });

  dependencies['engine']['inspectImage'].mockImplementation(async (reference) => ({
    Id: reference,
    RepoDigests: [(reference === 'sha256:old') ? 'nginx@sha256:aaa' : 'nginx@sha256:bbb'],
  }));

  return;
}

/**
 * Recreate - Queue Backup Inspections.
 *
 * Answers the inspections of a backup update in order: no leftover
 * rollback container, Outpost itself, the created replacement, and the
 * replacement failing its healthcheck.
 *
 * @param {Tests_Recreate_QueueBackupInspections_Dependencies} dependencies - Dependencies.
 * @param {Tests_Recreate_QueueBackupInspections_Fixture}      fixture      - Fixture.
 *
 * @returns {Tests_Recreate_QueueBackupInspections_Returns}
 *
 * @since 1.3.0
 */
function queueBackupInspections(dependencies: Tests_Recreate_QueueBackupInspections_Dependencies, fixture: Tests_Recreate_QueueBackupInspections_Fixture): Tests_Recreate_QueueBackupInspections_Returns {
  dependencies['engine']['inspectContainer']
    .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
    .mockResolvedValueOnce(outpostSelf)
    .mockResolvedValueOnce({
      ...fixture['replacement'],
      State: {
        Running: false,
        Status: 'created',
      },
    })
    .mockResolvedValueOnce(fixture['replacement']);

  return;
}

/**
 * Recreate - Roll Back With Look Alike.
 *
 * Runs a backup update that rolls back while a container that only looks
 * like one of Outpost's helpers mounts both backed-up volumes.
 *
 * @param {Tests_Recreate_RollBackWithLookAlike_LookAlike} lookAlike - Look alike.
 *
 * @returns {Tests_Recreate_RollBackWithLookAlike_Returns}
 *
 * @since 1.3.0
 */
async function rollBackWithLookAlike(lookAlike: Tests_Recreate_RollBackWithLookAlike_LookAlike): Tests_Recreate_RollBackWithLookAlike_Returns {
  const tempDirectory: Tests_Recreate_RollBackWithLookAlike_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-look-alike-'));
  const dependencies: Tests_Recreate_RollBackWithLookAlike_Dependencies = createDependencies();
  const events: Tests_Recreate_RollBackWithLookAlike_Events = [];
  const fixture: Tests_Recreate_RollBackWithLookAlike_Fixture = createBackupFixture();

  try {
    recordEngineEvents(dependencies, events);

    queueBackupInspections(dependencies, fixture);

    dependencies['engine']['listContainers']
      .mockResolvedValueOnce([])
      .mockResolvedValue([lookAlike]);

    const outcome: Tests_Recreate_RollBackWithLookAlike_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      selfId: 'outpost-id',
      volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
      failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
      volumeBackupMaxMib: 10,
    }, dependencies);

    return {
      outcome,
      events,
    };
  } finally {
    rmSync(tempDirectory, {
      recursive: true,
      force: true,
    });
  }
}

/**
 * Recreate - Container.
 *
 * Verifies kept originals vacate the reserved rollback name and that a crash
 * leftover stops an update before Outpost mutates any container.
 *
 * @since 1.1.0
 */
describe('recreateContainer', () => {
  it('frees the reserved name for the next update', async () => {
    const container: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: { Image: 'nginx:2' },
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };
    const dependencies: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Dependencies = createDependencies();

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce(replacement)
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        Id: 'newer-id',
        Image: 'sha256:newer',
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce({
        ...replacement,
        Id: 'newer-id',
        Image: 'sha256:newer',
        State: {
          Health: { Status: 'healthy' },
          Running: true,
          Status: 'running',
        },
      });

    dependencies['engine']['createContainer']
      .mockResolvedValueOnce('new-id')
      .mockResolvedValueOnce('newer-id');

    const firstOutcome: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_FirstOutcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies, false);

    expect(firstOutcome).toMatchObject({
      status: 'kept-unhealthy',
      detail: expect.stringContaining('web-outpost-kept-20261024T000000Z'),
    });

    expect(firstOutcome['detail']).toContain('old-id');

    expect(firstOutcome['detail']).toContain('sha256:old');

    expect(dependencies['engine']['renameContainer']).toHaveBeenNthCalledWith(1, 'old-id', 'web-outpost-previous');

    expect(dependencies['engine']['renameContainer']).toHaveBeenNthCalledWith(2, 'old-id', 'web-outpost-kept-20261024T000000Z');

    const secondOutcome: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_SecondOutcome = await recreateContainer(replacement, undefined, 'nginx:3', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(secondOutcome['status']).toBe('updated');

    expect(dependencies['engine']['renameContainer']).toHaveBeenNthCalledWith(3, 'new-id', 'web-outpost-previous');

    expect(dependencies['engine']['removeContainer']).toHaveBeenCalledExactlyOnceWith('new-id');

    return;
  });

  it('fails before stopping when the reserved name exists', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Dependencies = createDependencies();
    const leftover: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Leftover = {
      Id: 'leftover-id',
      Name: '/web-outpost-previous',
      Image: 'sha256:leftover',
      Config: { Image: 'nginx:old' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: false,
        Status: 'exited',
      },
    };

    dependencies['engine']['inspectContainer'].mockResolvedValueOnce(leftover);

    const outcome: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Outcome = await recreateContainer({
      ...leftover,
      Id: 'current-id',
      Name: '/web',
      Image: 'sha256:current',
      Config: { Image: 'nginx:1' },
      State: {
        Running: true,
        Status: 'running',
      },
    }, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome).toMatchObject({
      status: 'failed',
      detail: expect.stringContaining('leftover container web-outpost-previous (leftover-id)'),
    });

    expect(outcome['detail']).toContain('Remove or rename web-outpost-previous');

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    expect(dependencies['engine']['renameContainer']).not.toHaveBeenCalled();

    expect(dependencies['engine']['removeContainer']).not.toHaveBeenCalled();

    expect(dependencies['engine']['createContainer']).not.toHaveBeenCalled();

    return;
  });

  it('logs the last healthcheck entry before removing an unhealthy replacement', async () => {
    const events: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Events = [];
    const dependencies: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        events.push(`log:${message}`);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: { Image: 'nginx:2' },
      State: {
        Health: {
          Status: 'unhealthy',
          FailingStreak: 3,
          Log: [
            {
              ExitCode: 0,
              Output: 'healthy earlier',
            },
            {
              ExitCode: 1,
              Output: [
                '  curl: (7) Failed to connect',
                'line two  ',
              ].join('\n'),
            },
          ],
        },
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
      events.push(`remove:${id}`);

      return;
    });

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce(replacement);

    const outcome: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('rolled-back');

    expect(outcome['detail']).toContain('last health check exit code 1');

    expect(outcome['detail']).not.toContain('curl: (7)');

    expect(outcome['detail']).not.toContain('line two');

    expect(events).toHaveLength(2);

    expect(events[0]).toContain('log:');

    expect(events[0]).toContain('web');

    expect(events[0]).toContain('new-id');

    expect(events[0]).toContain('last health check exit code 1: curl: (7) Failed to connect line two');

    expect(events[1]).toBe('remove:new-id');

    return;
  });

  it('caps long healthcheck output and logs it on health timeout before rollback', async () => {
    const events: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Events = [];
    let currentTime: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_CurrentTime = Date.parse('2026-10-24T00:00:00.000Z');
    const dependencies: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Dependencies = {
      ...createDependencies(),
      now: () => new Date(currentTime),
      sleep: vi.fn(async (milliseconds) => {
        currentTime += milliseconds;

        return;
      }),
      logWarn: (message) => {
        events.push(`log:${message}`);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: {
        Healthcheck: {
          Interval: 5_000_000_000,
          StartPeriod: 5_000_000_000,
        },
        Image: 'nginx:2',
      },
      State: {
        Health: {
          Status: 'starting',
          FailingStreak: 2,
          Log: [{
            ExitCode: 28,
            Output: 'x'.repeat(400),
          }],
        },
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
      events.push(`remove:${id}`);

      return;
    });

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValue(replacement);

    const outcome: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('rolled-back');

    expect(outcome['detail']).toContain('New container did not become healthy within 30s');

    expect(outcome['detail']).toContain('last health check exit code 28');

    expect(outcome['detail']).not.toContain('x'.repeat(20));

    expect(events).toHaveLength(2);

    expect(events[0]).toContain('last health check exit code 28:');

    expect(events[0]).toContain('...');

    expect(events[0]).not.toContain('x'.repeat(250));

    expect(events[1]).toBe('remove:new-id');

    return;
  });

  it('strips ANSI escape sequences and control characters from healthcheck logs without leaking output into detail', async () => {
    const events: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Events = [];
    const dependencies: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        events.push(`log:${message}`);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: { Image: 'nginx:2' },
      State: {
        Health: {
          Status: 'unhealthy',
          FailingStreak: 3,
          Log: [{
            ExitCode: 2,
            Output: '\u001b[31mERR\u001b[0m\u001b]0;title\u0007\u001b]8;;https://example.com\u001b\\Bearer\u001b]8;;\u001b\\\u0000secret-token\u007f\u0085line2\u2028line3\u2029\tend',
          }],
        },
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
      events.push(`remove:${id}`);

      return;
    });

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce(replacement);

    const outcome: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('rolled-back');

    expect(outcome['detail']).toContain('last health check exit code 2');

    expect(outcome['detail']).not.toContain('secret-token');

    expect(outcome['detail']).not.toContain('Bearer');

    expect(events).toHaveLength(2);

    expect(events[0]).toContain('last health check exit code 2: ERRBearer secret-token line2 line3 end');

    expect(events[0]).not.toContain('\u001b');

    expect(events[0]).not.toContain('\u0000');

    expect(events[0]).not.toContain('\u007f');

    expect(events[0]).not.toContain('\u0085');

    expect(events[0]).not.toContain('\u2028');

    expect(events[0]).not.toContain('\u2029');

    expect(events[1]).toBe('remove:new-id');

    return;
  });

  it('fails before stopping when backup volumes are invalid', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/unmounted' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['inspectContainer'].mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'));

    const outcome: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenBackupVolumesAreInvalid_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('failed');

    expect(outcome['detail']).toContain('not mounted');

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    return;
  });

  it('fails before stopping and explains how to clear a dashboard path that is no longer mounted', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: {},
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['inspectContainer'].mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'));

    const outcome: Tests_Recreate_RecreateContainer_FailsBeforeStoppingAndExplainsHowToClearADashboardPathThatIsNoLongerMounted_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      backupVolumeSelections: { web: ['/old-data'] },
    }, dependencies);

    expect(outcome).toStrictEqual({
      status: 'failed',
      detail: 'Backup volume /old-data was chosen on the Containers page but is no longer mounted on web. Clear it under Backup volumes on the Containers page. Outpost did not stop or remove any container',
    });

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    return;
  });

  it('fails before stopping when another container uses a backed-up volume', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Dependencies = createDependencies();
    const fixture: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Fixture = createBackupFixture();

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce(outpostSelf);

    dependencies['engine']['listContainers'].mockResolvedValueOnce([
      {
        Id: 'old-id',
        Names: ['/web'],
        Image: 'nginx:1',
        ImageID: 'sha256:old',
        State: 'running',
        Mounts: [
          {
            Type: 'volume',
            Name: 'web-config',
            Destination: '/config',
          },
          {
            Type: 'volume',
            Name: 'web-data',
            Destination: '/var/lib/app/data',
          },
        ],
      },
      {
        Id: 'sync-id',
        Names: ['/web-sync'],
        Image: 'rsync:1',
        ImageID: 'sha256:sync',
        State: 'exited',
        Mounts: [{
          Type: 'volume',
          Name: 'web-data',
          Destination: '/data',
        }],
      },
      {
        Id: 'backup-id',
        Names: ['/web-backup'],
        Image: 'restic:1',
        ImageID: 'sha256:backup',
        State: 'running',
        Mounts: [
          {
            Type: 'bind',
            Source: '/srv/web-data',
            Destination: '/srv',
          },
          {
            Type: 'volume',
            Name: 'web-data',
            Destination: '/backup/source',
          },
        ],
      },
      {
        Id: 'other-id',
        Names: ['/other'],
        Image: 'redis:7',
        ImageID: 'sha256:redis',
        State: 'running',
      },
    ]);

    const outcome: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenAnotherContainerUsesABackedUpVolume_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      selfId: 'outpost-id',
    }, dependencies);

    expect(outcome).toStrictEqual({
      status: 'failed',
      detail: 'Invalid io.cbnventures.outpost.backup-volumes path "/var/lib/app/data" on web: volume web-data is also mounted by web-backup, web-sync. A restore would empty it and put back older files under those containers, so Outpost only backs up volumes that no other container mounts, running or stopped. Outpost did not stop or remove any container',
    });

    expect(dependencies['engine']['listContainers']).toHaveBeenCalledWith(true);

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    return;
  });

  it('fails before stopping when the containers using a backed-up volume cannot be listed', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Dependencies = createDependencies();
    const fixture: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Fixture = createBackupFixture();

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce(outpostSelf);

    dependencies['engine']['listContainers'].mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 500: server error'));

    const outcome: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheContainersUsingABackedUpVolumeCannotBeListed_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      selfId: 'outpost-id',
    }, dependencies);

    expect(outcome).toStrictEqual({
      status: 'failed',
      detail: 'Cannot back up volumes for web because Outpost could not check which other containers mount them: Docker Engine API returned HTTP 500: server error. Outpost did not stop or remove any container',
    });

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    return;
  });

  it('snapshots volumes while stopped and cleans staging after healthy update', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-ok-'));
    const dependencies: Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Events = [];
    const container: Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config,/var/lib/app/data' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [
        {
          Type: 'volume',
          Name: 'web-config',
          Destination: '/config',
          RW: true,
        },
        {
          Type: 'volume',
          Name: 'web-data',
          Destination: '/var/lib/app/data',
          RW: true,
        },
      ],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'healthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['stopContainer'].mockImplementation(async () => {
        events.push('stop:old-id');

        return;
      });

      dependencies['engine']['getContainerArchive'].mockImplementation(async (id, containerPath, destinationPath) => {
        events.push(`snapshot:${id}:${containerPath}`);

        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['renameContainer'].mockImplementation(async (id, name) => {
        events.push(`rename:${id}:${name}`);

        return;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_SnapshotsVolumesWhileStoppedAndCleansStagingAfterHealthyUpdate_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('updated');

      expect(outcome['detail']).toContain('snapshotted 2 volumes');

      expect(events).toStrictEqual([
        'stop:old-id',
        'snapshot:old-id:/config',
        'snapshot:old-id:/var/lib/app/data',
        'rename:old-id:web-outpost-previous',
      ]);

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('snapshots volumes from the label and the dashboard setting together', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-ok-'));
    const dependencies: Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Events = [];
    const container: Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [
        {
          Type: 'volume',
          Name: 'web-config',
          Destination: '/config',
          RW: true,
        },
        {
          Type: 'volume',
          Name: 'web-data',
          Destination: '/var/lib/app/data',
          RW: true,
        },
      ],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'healthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['stopContainer'].mockImplementation(async () => {
        events.push('stop:old-id');

        return;
      });

      dependencies['engine']['getContainerArchive'].mockImplementation(async (id, containerPath, destinationPath) => {
        events.push(`snapshot:${id}:${containerPath}`);

        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['renameContainer'].mockImplementation(async (id, name) => {
        events.push(`rename:${id}:${name}`);

        return;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_SnapshotsVolumesFromTheLabelAndTheDashboardSettingTogether_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
        backupVolumeSelections: {
          other: ['/srv'],
          web: [
            '/var/lib/app/data/',
            '/config',
          ],
        },
      }, dependencies);

      expect(outcome['status']).toBe('updated');

      expect(outcome['detail']).toContain('snapshotted 2 volumes (/config, /var/lib/app/data)');

      expect(events).toStrictEqual([
        'stop:old-id',
        'snapshot:old-id:/config',
        'snapshot:old-id:/var/lib/app/data',
        'rename:old-id:web-outpost-previous',
      ]);

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('names the dashboard setting when a volume chosen there cannot be backed up', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Dependencies = createDependencies();
    const fixture: Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Fixture = createBackupFixture();
    const container: Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Container = {
      ...fixture['container'],
      Config: {
        ...fixture['container']['Config'],
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
    };

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce(outpostSelf);

    dependencies['engine']['listContainers'].mockResolvedValueOnce([{
      Id: 'sync-id',
      Names: ['/web-sync'],
      Image: 'rsync:1',
      ImageID: 'sha256:sync',
      State: 'running',
      Mounts: [{
        Type: 'volume',
        Name: 'web-data',
        Destination: '/data',
      }],
    }]);

    const outcome: Tests_Recreate_RecreateContainer_NamesTheDashboardSettingWhenAVolumeChosenThereCannotBeBackedUp_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      selfId: 'outpost-id',
      backupVolumeSelections: { web: ['/var/lib/app/data'] },
    }, dependencies);

    expect(outcome).toStrictEqual({
      status: 'failed',
      detail: 'Invalid Backup volumes setting path "/var/lib/app/data" on web: volume web-data is also mounted by web-sync. A restore would empty it and put back older files under those containers, so Outpost only backs up volumes that no other container mounts, running or stopped. Outpost did not stop or remove any container',
    });

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    return;
  });

  it('updates a container named like a built-in object property', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Container = {
      Id: 'old-id',
      Name: '/toString',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: toString-outpost-previous'))
      .mockResolvedValueOnce({
        ...container,
        Id: 'new-id',
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce({
        ...container,
        Id: 'new-id',
        State: {
          Health: { Status: 'healthy' },
          Running: true,
          Status: 'running',
        },
      });

    const outcome: Tests_Recreate_RecreateContainer_UpdatesAContainerNamedLikeABuiltInObjectProperty_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      backupVolumeSelections: { web: ['/data'] },
    }, dependencies);

    expect(outcome['status']).toBe('updated');

    expect(dependencies['engine']['getContainerArchive']).not.toHaveBeenCalled();

    return;
  });

  it('restarts old container when volume snapshot exceeds size cap', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-cap-'));
    const dependencies: Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf);

      dependencies['engine']['getContainerArchive'].mockRejectedValueOnce(new Error('Volume archive for "/config" exceeded the maximum backup size limit'));

      const outcome: Tests_Recreate_RecreateContainer_RestartsOldContainerWhenVolumeSnapshotExceedsSizeCap_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 1,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('exceeded the maximum backup size limit');

      expect(outcome['detail']).toContain('restarted the previous container');

      expect(dependencies['engine']['createContainer']).not.toHaveBeenCalled();

      expect(dependencies['engine']['startContainer']).toHaveBeenCalledWith('old-id');

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('restores volume snapshots on rollback', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-rb-'));
    const dependencies: Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Events = [];
    const container: Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config,/var/lib/app/data' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [
        {
          Type: 'volume',
          Name: 'web-config',
          Destination: '/config',
          RW: true,
        },
        {
          Type: 'volume',
          Name: 'web-data',
          Destination: '/var/lib/app/data',
          RW: true,
        },
      ],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
        events.push(`remove:${id}`);

        return;
      });

      dependencies['engine']['putContainerArchive'].mockImplementation(async (id, parentPath) => {
        events.push(`restore:${id}:${parentPath}`);

        return;
      });

      dependencies['engine']['startContainer'].mockImplementation(async (id) => {
        events.push(`start:${id}`);

        return;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_RestoresVolumeSnapshotsOnRollback_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toContain('restored 2 volume snapshots (/config, /var/lib/app/data) over the current volume contents because Outpost could not keep a copy of the failed update\'s volume data (no folder is set for failed-update copies); newer files from the failed update may remain, so check these volumes by hand');

      expect(outcome['summary']).toBe('Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain');

      expect(events).toStrictEqual([
        'start:new-id',
        'remove:new-id',
        'restore:old-id:/',
        'restore:old-id:/var/lib/app',
        'start:old-id',
      ]);

      expect(dependencies['engine']['waitContainer']).not.toHaveBeenCalled();

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps a copy of the failed update', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-exact-'));
    const failedUpdateDirectory: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_FailedUpdateDirectory = join(tempDirectory, 'failed-updates');
    const folder: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Folder = join(failedUpdateDirectory, 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...fixture['replacement'],
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce({
          ...fixture['replacement'],
          State: {
            Health: { Status: 'starting' },
            Running: true,
            Status: 'running',
          },
        })
        .mockResolvedValueOnce(fixture['replacement']);

      const outcome: Tests_Recreate_RecreateContainer_KeepsACopyOfTheFailedUpdate_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome).toStrictEqual({
        status: 'rolled-back',
        detail: `New container is unhealthy (last health check exit code 1); rolled back to the previous container and restored 2 volume snapshots exactly (/config, /var/lib/app/data); a copy of the failed update's volume data is kept at ${folder}`,
      });

      expect(events).toStrictEqual([
        'stop:old-id',
        'archive:old-id:/config',
        'archive:old-id:/var/lib/app/data',
        'rename:old-id:web-outpost-previous',
        'create:web',
        'start:new-id',
        'stop:new-id',
        'archive:new-id:/config',
        'archive:new-id:/var/lib/app/data',
        'logs:new-id:10485742:1792800000',
        'remove:new-id',
        'create:web-outpost-restore-20261024T000000Z-0',
        'start:helper-1',
        'wait:helper-1:not-running',
        'remove:helper-1',
        'restore:old-id:/',
        'create:web-outpost-restore-20261024T000000Z-1',
        'start:helper-2',
        'wait:helper-2:not-running',
        'remove:helper-2',
        'restore:old-id:/var/lib/app',
        'rename:old-id:web',
        'start:old-id',
      ]);

      expect(dependencies['engine']['createContainer']).toHaveBeenCalledWith('web-outpost-restore-20261024T000000Z-0', {
        Image: 'sha256:outpost',
        Entrypoint: ['find'],
        Cmd: [
          '/outpost-restore-target',
          '-xdev',
          '-mindepth',
          '1',
          '-delete',
        ],
        User: '0:0',
        Labels: {
          'io.cbnventures.outpost.enable': 'false',
          'io.cbnventures.outpost.restore-helper': 'web',
        },
        Healthcheck: { Test: ['NONE'] },
        NetworkDisabled: true,
        HostConfig: {
          AutoRemove: false,
          CapAdd: [
            'DAC_OVERRIDE',
            'FOWNER',
          ],
          CapDrop: ['ALL'],
          Mounts: [{
            Type: 'volume',
            Source: 'web-config',
            Target: '/outpost-restore-target',
          }],
          NetworkMode: 'none',
          Privileged: false,
          ReadonlyRootfs: true,
          RestartPolicy: { Name: 'no' },
          SecurityOpt: ['no-new-privileges'],
        },
      });

      expect(readdirSync(join(tempDirectory, 'volume-backups'))).toStrictEqual([]);

      expect(dependencies['freeDiskBytes'].mock.calls).toStrictEqual([
        [join(tempDirectory, 'volume-backups')],
        [failedUpdateDirectory],
      ]);

      expect(readdirSync(folder).sort()).toStrictEqual([
        'README.txt',
        'container.log',
        'volume-0.tar',
        'volume-1.tar',
      ]);

      expect((statSync(folder)['mode'] % 512).toString(8)).toBe('700');

      expect((statSync(join(folder, 'README.txt'))['mode'] % 512).toString(8)).toBe('600');

      expect((statSync(join(folder, 'container.log'))['mode'] % 512).toString(8)).toBe('600');

      expect(readFileSync(join(folder, 'volume-0.tar'), 'utf-8')).toBe('new-id:/config');

      expect(readFileSync(join(folder, 'container.log'), 'utf-8')).toBe([
        '2026-10-24T00:00:00Z booting',
        '2026-10-24T00:00:00Z migration failed',
        '',
      ].join('\n'));

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toBe([
        'Outpost kept this folder after a failed update',
        '==============================================',
        '',
        'Container:     web',
        'Time (UTC):    2026-10-24T00:00:00.000Z',
        'Old image:     nginx:1',
        'Old image ID:  sha256:old',
        'Old digest:    nginx@sha256:aaa',
        'New image:     nginx:2',
        'New image ID:  sha256:new',
        'New digest:    nginx@sha256:bbb',
        '',
        'Why the update failed',
        '---------------------',
        'New container is unhealthy (last health check exit code 1)',
        'Health check details: last health check exit code 1: migration failed',
        '',
        'What Outpost did',
        '----------------',
        'Outpost stopped the new version and saved a copy of its Docker volumes in this folder. Then it emptied each backed-up volume, restored the snapshot it took before the update so the volumes match that moment exactly, and restarted the old version.',
        '',
        'What is in this folder',
        '----------------------',
        'volume-0.tar   Copy of /config from the failed new version',
        'volume-1.tar   Copy of /var/lib/app/data from the failed new version',
        'container.log  Everything the failed container printed (stdout and stderr), with Docker\'s time on each line, from its first start until Outpost decided it failed. Logs may contain sensitive data, such as passwords or personal details, so share this file with care.',
        '',
        'How to look inside',
        '------------------',
        'From this folder, list what an archive holds:',
        '  tar -tvf volume-0.tar',
        'Unpack it into a new folder to read the files:',
        '  mkdir inspect && tar -xf volume-0.tar -C inspect',
        'Do not copy these files into the running container unless you are sure you want the failed version\'s data back.',
        '',
        'What happened, step by step',
        '---------------------------',
        'Times are UTC. container.log has Docker\'s time on each line, so you can read the two side by side.',
        '2026-10-24T00:00:00.000Z  Stopped the old container old-id',
        '2026-10-24T00:00:00.000Z  Took a snapshot of /config (9 bytes)',
        '2026-10-24T00:00:00.000Z  Took a snapshot of /var/lib/app/data (9 bytes)',
        '2026-10-24T00:00:00.000Z  Renamed the old container to web-outpost-previous',
        '2026-10-24T00:00:00.000Z  Created the new container new-id from nginx:2',
        '2026-10-24T00:00:00.000Z  Started the new container',
        '2026-10-24T00:00:00.000Z  Checked the new container: running, health starting, restart count 0',
        '2026-10-24T00:00:00.000Z  Checked the new container: running, health unhealthy, restart count 0',
        '2026-10-24T00:00:00.000Z  Decided the update failed: New container is unhealthy (last health check exit code 1)',
        '2026-10-24T00:00:00.000Z  Stopped the failed container',
        '2026-10-24T00:00:00.000Z  Saved a copy of /config as volume-0.tar (9 bytes)',
        '2026-10-24T00:00:00.000Z  Saved a copy of /var/lib/app/data as volume-1.tar (9 bytes)',
        '2026-10-24T00:00:00.000Z  Saved container.log (67 bytes)',
        '2026-10-24T00:00:00.000Z  Removed the failed container',
        '2026-10-24T00:00:00.000Z  Emptied volume web-config with a restore helper',
        '2026-10-24T00:00:00.000Z  Restored the snapshot of /config',
        '2026-10-24T00:00:00.000Z  Emptied volume web-data with a restore helper',
        '2026-10-24T00:00:00.000Z  Restored the snapshot of /var/lib/app/data',
        '2026-10-24T00:00:00.000Z  Renamed the old container back to web',
        '2026-10-24T00:00:00.000Z  Started the old container',
        '',
        'When you are done',
        '-----------------',
        'Delete this folder:',
        `  rm -rf "${folder}"`,
        'That path is inside the Outpost container. On the host, delete the same folder in Outpost\'s data volume.',
        'It stays until you delete it. Outpost keeps the 3 newest of these folders for each container and deletes older ones when another update fails. Restarting Outpost never deletes them.',
        '',
      ].join('\n'));
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('copies a volume back when another container starts using it', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-shared-'));
    const failedUpdateDirectory: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_FailedUpdateDirectory = join(tempDirectory, 'failed-updates');
    const folder: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Folder = join(failedUpdateDirectory, 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Fixture = createBackupFixture();
    const ignored: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Ignored = [
      {
        Id: 'old-id',
        Names: ['/web-outpost-previous'],
        Image: 'nginx:1',
        ImageID: 'sha256:old',
        State: 'exited',
        Mounts: [{
          Type: 'volume',
          Name: 'web-data',
          Destination: '/var/lib/app/data',
        }],
      },
      {
        Id: 'new-id',
        Names: ['/web'],
        Image: 'nginx:2',
        ImageID: 'sha256:new',
        State: 'exited',
        Mounts: [{
          Type: 'volume',
          Name: 'web-data',
          Destination: '/var/lib/app/data',
        }],
      },
      {
        Id: 'helper-1',
        Names: ['/web-outpost-restore-20261024T000000Z-0'],
        Image: 'sha256:outpost',
        ImageID: 'sha256:outpost',
        Labels: { 'io.cbnventures.outpost.restore-helper': 'web' },
        State: 'created',
        Mounts: [{
          Type: 'volume',
          Name: 'web-data',
          Destination: '/outpost-restore-target',
        }],
      },
      {
        Id: 'outpost-id',
        Names: ['/outpost'],
        Image: 'sha256:outpost',
        ImageID: 'sha256:outpost',
        State: 'running',
        Mounts: [{
          Type: 'volume',
          Name: 'web-data',
          Destination: '/outpost-restore-target',
        }],
      },
    ];

    try {
      recordEngineEvents(dependencies, events);

      queueBackupInspections(dependencies, fixture);

      dependencies['engine']['listContainers']
        .mockResolvedValueOnce([])
        .mockResolvedValueOnce(ignored)
        .mockResolvedValueOnce([
          ...ignored,
          {
            Id: 'sonarr-id',
            Names: ['/sonarr'],
            Image: 'sonarr:1',
            ImageID: 'sha256:sonarr',
            State: 'running',
            Mounts: [{
              Type: 'volume',
              Name: 'web-data',
              Destination: '/data',
            }],
          },
        ]);

      // A short id, as HOSTNAME gives, so only the full id Docker reports for Outpost matches the listed container.
      const outcome: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);
      const readme: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAnotherContainerStartsUsingIt_Readme = readFileSync(join(folder, 'README.txt'), 'utf-8');

      expect(outcome).toStrictEqual({
        status: 'rolled-back',
        detail: `New container is unhealthy (last health check exit code 1); rolled back to the previous container and restored 2 volume snapshots (/config, /var/lib/app/data), but copied /var/lib/app/data back over the current contents instead of emptying it first because volume web-data is now also mounted by sonarr, so newer files from the failed update may remain; check it by hand; a copy of the failed update's volume data is kept at ${folder}`,
        summary: 'Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain',
      });

      expect(events.filter((event) => event.startsWith('create:') === true || event.startsWith('restore:') === true)).toStrictEqual([
        'create:web',
        'create:web-outpost-restore-20261024T000000Z-0',
        'restore:old-id:/',
        'restore:old-id:/var/lib/app',
      ]);

      expect(dependencies['engine']['listContainers']).toHaveBeenCalledTimes(3);

      expect(readme).toContain('2026-10-24T00:00:00.000Z  Did not empty volume web-data because it is now also mounted by sonarr');

      expect(readme).toContain('2026-10-24T00:00:00.000Z  Copied the snapshot of /var/lib/app/data back over the current contents');

      expect(readme).toContain('It emptied each volume first, except /var/lib/app/data: volume web-data is now also mounted by sonarr. That snapshot was copied back over the current contents, so files the failed version created may still be there. Check it by hand.');
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('copies a volume back when a container with a copied restore-helper label mounts it', async () => {
    const result: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerWithACopiedRestoreHelperLabelMountsIt_Result = await rollBackWithLookAlike({
      Id: 'impostor-id',
      Names: ['/impostor'],
      Image: 'impostor:1',
      ImageID: 'sha256:impostor',
      Labels: { 'io.cbnventures.outpost.restore-helper': 'web' },
      State: 'running',
      Mounts: [
        {
          Type: 'volume',
          Name: 'web-config',
          Destination: '/a',
        },
        {
          Type: 'volume',
          Name: 'web-data',
          Destination: '/b',
        },
      ],
    });

    expect(result['outcome']['status']).toBe('rolled-back');

    expect(result['outcome']['detail']).toContain('but copied /config, /var/lib/app/data back over the current contents instead of emptying them first because volume web-config is now also mounted by impostor and volume web-data is now also mounted by impostor');

    expect(result['events'].some((event) => event.includes('-outpost-restore-') === true)).toBe(false);

    return;
  });

  it('copies a volume back when a container with another restore-helper label value mounts it', async () => {
    const result: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerWithAnotherRestoreHelperLabelValueMountsIt_Result = await rollBackWithLookAlike({
      Id: 'other-helper-id',
      Names: ['/other-helper'],
      Image: 'sha256:outpost',
      ImageID: 'sha256:outpost',
      Labels: { 'io.cbnventures.outpost.restore-helper': 'sonarr' },
      State: 'created',
      Mounts: [
        {
          Type: 'volume',
          Name: 'web-config',
          Destination: '/outpost-restore-target',
        },
        {
          Type: 'volume',
          Name: 'web-data',
          Destination: '/outpost-restore-target-2',
        },
      ],
    });

    expect(result['outcome']['status']).toBe('rolled-back');

    expect(result['outcome']['detail']).toContain('but copied /config, /var/lib/app/data back over the current contents instead of emptying them first because volume web-config is now also mounted by other-helper and volume web-data is now also mounted by other-helper');

    expect(result['events'].some((event) => event.includes('-outpost-restore-') === true)).toBe(false);

    return;
  });

  it('copies a volume back when a container named like the self-update helper mounts it', async () => {
    const result: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenAContainerNamedLikeTheSelfUpdateHelperMountsIt_Result = await rollBackWithLookAlike({
      Id: 'x-helper-id',
      Names: ['/x-outpost-self-update'],
      Image: 'x:1',
      ImageID: 'sha256:x',
      State: 'running',
      Mounts: [
        {
          Type: 'volume',
          Name: 'web-config',
          Destination: '/a',
        },
        {
          Type: 'volume',
          Name: 'web-data',
          Destination: '/b',
        },
      ],
    });

    expect(result['outcome']['status']).toBe('rolled-back');

    expect(result['outcome']['detail']).toContain('but copied /config, /var/lib/app/data back over the current contents instead of emptying them first because volume web-config is now also mounted by x-outpost-self-update and volume web-data is now also mounted by x-outpost-self-update');

    expect(result['events'].some((event) => event.includes('-outpost-restore-') === true)).toBe(false);

    return;
  });

  it('copies a volume back when Outpost cannot check who uses it', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-unlisted-'));
    const failedUpdateDirectory: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_FailedUpdateDirectory = join(tempDirectory, 'failed-updates');
    const dependencies: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      queueBackupInspections(dependencies, fixture);

      dependencies['engine']['listContainers']
        .mockResolvedValueOnce([])
        .mockRejectedValueOnce(new Error('socket hang up'))
        .mockRejectedValueOnce(new Error('socket hang up'));

      const outcome: Tests_Recreate_RecreateContainer_CopiesAVolumeBackWhenOutpostCannotCheckWhoUsesIt_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toContain('but copied /config, /var/lib/app/data back over the current contents instead of emptying them first because Outpost could not check which containers mount volume web-config (socket hang up) and Outpost could not check which containers mount volume web-data (socket hang up), so newer files from the failed update may remain; check them by hand');

      expect(outcome['summary']).toBe('Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain');

      expect(events.some((event) => event.includes('-outpost-restore-') === true)).toBe(false);

      expect(events.filter((event) => event.startsWith('restore:') === true)).toStrictEqual([
        'restore:old-id:/',
        'restore:old-id:/var/lib/app',
      ]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('skips the failed update copy over the size cap', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-capture-cap-'));
    const failedUpdateDirectory: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_FailedUpdateDirectory = join(tempDirectory, 'failed-updates');
    const folder: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Folder = join(failedUpdateDirectory, 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['engine']['getContainerArchive'].mockImplementation(async (id, containerPath, destinationPath, maxBytes) => {
        events.push(`archive:${id}:${containerPath}`);

        if (id === 'new-id' && containerPath === '/var/lib/app/data') {
          throw new Error(`Volume archive for "${containerPath}" exceeded the maximum backup size limit`);
        }

        writeFileSync(destinationPath, `${id}:${containerPath}`);

        return Math.min(maxBytes, 9);
      });

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_SkipsTheFailedUpdateCopyOverTheSizeCap_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory,
        volumeBackupMaxMib: 1,
      }, dependencies);

      expect(outcome).toStrictEqual({
        status: 'rolled-back',
        detail: `New container is unhealthy (last health check exit code 1); rolled back to the previous container and restored 2 volume snapshots (/config, /var/lib/app/data) over the current volume contents because Outpost could not keep a copy of the failed update's volume data (Outpost could not save a copy of /var/lib/app/data: Volume archive for "/var/lib/app/data" exceeded the maximum backup size limit); newer files from the failed update may remain, so check these volumes by hand; details are in ${folder}`,
        summary: 'Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain',
      });

      expect(dependencies['engine']['waitContainer']).not.toHaveBeenCalled();

      expect(events.filter((event) => event.startsWith('restore:') === true)).toStrictEqual([
        'restore:old-id:/',
        'restore:old-id:/var/lib/app',
      ]);

      expect(readdirSync(folder).sort()).toStrictEqual([
        'README.txt',
        'container.log',
      ]);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain([
        'What Outpost did',
        '----------------',
        'Outpost could not save a full copy of the failed version\'s volumes, so it did not empty them. It copied the snapshot taken before the update back over the current contents and restarted the old version. Files the failed version created may still be in the volumes, so check them by hand.',
        '',
        'What is in this folder',
        '----------------------',
        'No volume copies. Outpost could not save a copy of /var/lib/app/data: Volume archive for "/var/lib/app/data" exceeded the maximum backup size limit. The copies count against the volume backup limit (1 MiB), and partial copies were deleted.',
      ].join('\n'));
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('falls back to a merge restore when the failed-update folder cannot be created', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-capture-fail-'));
    const dependencies: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Fixture = createBackupFixture();

    try {
      writeFileSync(join(tempDirectory, 'failed-updates'), 'not a folder');

      recordEngineEvents(dependencies, events);

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheFailedUpdateFolderCannotBeCreated_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toContain('over the current volume contents because Outpost could not keep a copy of the failed update\'s volume data (could not create a folder in');

      expect(outcome['detail']).toContain('so check these volumes by hand');

      expect(outcome['detail']).not.toContain('details are in');

      expect(outcome['summary']).toBe('Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain');

      expect(dependencies['engine']['waitContainer']).not.toHaveBeenCalled();

      expect(events).toContain('start:old-id');
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('notes missing container logs in the readme', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-nologs-'));
    const folder: Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Folder = join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['engine']['streamContainerLogs'].mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 501: configured logging driver does not support reading'));

      dependencies['engine']['inspectImage'].mockRejectedValue(new Error('Docker Engine API returned HTTP 500: busy'));

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_NotesMissingContainerLogsInTheReadme_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['detail']).toContain('restored 2 volume snapshots exactly');

      expect(readdirSync(folder).sort()).toStrictEqual([
        'README.txt',
        'volume-0.tar',
        'volume-1.tar',
      ]);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain('Old digest:    not available');

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain('No container.log. Outpost could not save the container\'s log: Docker Engine API returned HTTP 501: configured logging driver does not support reading.');

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain([
        '2026-10-24T00:00:00.000Z  Could not save container.log: Docker Engine API returned HTTP 501: configured logging driver does not support reading',
        '2026-10-24T00:00:00.000Z  Removed the failed container',
      ].join('\n'));
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('notes a shortened container log in the readme', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-shortlog-'));
    const folder: Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Folder = join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['engine']['streamContainerLogs'].mockImplementationOnce(async (id, destinationPath, maxBytes) => {
        events.push(`logs:${id}:${String(maxBytes)}`);

        writeFileSync(destinationPath, [
          'start',
          '… 2097134 bytes omitted …',
          'end',
          '',
        ].join('\n'));

        return {
          totalBytes: maxBytes + 2097134,
          omittedBytes: 2097134,
        };
      });

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_NotesAShortenedContainerLogInTheReadme_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 1,
      }, dependencies);

      expect(outcome['detail']).toContain('restored 2 volume snapshots exactly');

      expect(events).toContain('logs:new-id:1048558');

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain('container.log  Everything the failed container printed (stdout and stderr), with Docker\'s time on each line, from its first start until Outpost decided it failed. It was bigger than the space left under the volume backup limit (1 MiB), so Outpost kept the beginning and the end and left out 2097134 bytes in the middle, at the line that says how many bytes were left out. Logs may contain sensitive data, such as passwords or personal details, so share this file with care.');

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain('2026-10-24T00:00:00.000Z  Saved container.log (the log was 3145692 bytes; 2097134 bytes in the middle were left out)');
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('skips the update before stopping when the disk is too full for the volume backup', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-nospace-'));
    const volumeBackupDirectory: Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_VolumeBackupDirectory = join(tempDirectory, 'volume-backups');
    const dependencies: Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Dependencies = createDependencies();
    const fixture: Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Fixture = createBackupFixture();

    try {
      dependencies['freeDiskBytes'].mockReturnValue(800 * 1024 * 1024);

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_SkipsTheUpdateBeforeStoppingWhenTheDiskIsTooFullForTheVolumeBackup_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory,
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 512,
      }, dependencies);

      expect(outcome).toStrictEqual({
        status: 'skipped',
        detail: `Not enough free disk space for the volume backup: need 1.5 GiB, have 800.0 MiB on ${volumeBackupDirectory}. Outpost did not stop or remove any container`,
        summary: 'Not enough free disk space for the volume backup',
      });

      expect(dependencies['freeDiskBytes']).toHaveBeenCalledWith(volumeBackupDirectory);

      expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('falls back to a merge restore when the disk is too full for the failed-update copy', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-capture-nospace-'));
    const failedUpdateDirectory: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_FailedUpdateDirectory = join(tempDirectory, 'failed-updates');
    const folder: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Folder = join(failedUpdateDirectory, 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['freeDiskBytes']
        .mockReturnValueOnce(4 * 1024 * 1024 * 1024 * 1024)
        .mockReturnValueOnce((1024 + 5) * 1024 * 1024);

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskIsTooFullForTheFailedUpdateCopy_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory,
        volumeBackupMaxMib: 512,
      }, dependencies);

      expect(outcome).toStrictEqual({
        status: 'rolled-back',
        detail: `New container is unhealthy (last health check exit code 1); rolled back to the previous container and restored 2 volume snapshots (/config, /var/lib/app/data) over the current volume contents because Outpost could not keep a copy of the failed update's volume data (Not enough free disk space for the copy: need 1.5 GiB, have 1.0 GiB on ${failedUpdateDirectory}); newer files from the failed update may remain, so check these volumes by hand; details are in ${folder}`,
        summary: 'Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain',
      });

      expect(dependencies['freeDiskBytes']).toHaveBeenLastCalledWith(failedUpdateDirectory);

      expect(events.filter((event) => event.startsWith('archive:new-id') === true)).toStrictEqual([]);

      // Only the free space above the 1 GiB margin goes to the log.
      expect(events).toContain('logs:new-id:5242880:1792800000');

      expect(dependencies['engine']['waitContainer']).not.toHaveBeenCalled();

      expect(readdirSync(folder).sort()).toStrictEqual([
        'README.txt',
        'container.log',
      ]);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain(`No volume copies. Not enough free disk space for the copy: need 1.5 GiB, have 1.0 GiB on ${failedUpdateDirectory}. The copies count against the volume backup limit (512 MiB), and partial copies were deleted.`);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain('2026-10-24T00:00:00.000Z  Skipped the volume copies: not enough free disk space (need 1.5 GiB, have 1.0 GiB)');
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('skips the failed container log when no free space is left above the margin', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-log-nospace-'));
    const folder: Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Folder = join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['freeDiskBytes']
        .mockReturnValueOnce(4 * 1024 * 1024 * 1024 * 1024)
        .mockReturnValueOnce(512 * 1024 * 1024);

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_SkipsTheFailedContainerLogWhenNoFreeSpaceIsLeftAboveTheMargin_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 512,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(dependencies['engine']['streamContainerLogs']).not.toHaveBeenCalled();

      expect(readdirSync(folder)).toStrictEqual(['README.txt']);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain('No container.log. There was not enough free disk space left to save it.');
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('restarts the old container when the disk fills during the snapshot', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-enospc-'));
    const volumeBackupDirectory: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_VolumeBackupDirectory = join(tempDirectory, 'volume-backups');
    const dependencies: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Dependencies = createDependencies();
    const warnings: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Warnings = [];
    const fixture: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Fixture = createBackupFixture();

    try {
      Reflect.set(dependencies, 'logWarn', (message: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Message) => {
        warnings.push(message);

        return;
      });

      dependencies['freeDiskBytes'].mockImplementationOnce((path) => {
        if (path !== '') {
          throw new Error('ENOSYS: function not implemented, statfs');
        }

        return 0;
      });

      dependencies['engine']['getContainerArchive'].mockRejectedValueOnce(new Error(`The disk ran out of space while writing ${join(volumeBackupDirectory, 'volume-0.tar')}`));

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenTheDiskFillsDuringTheSnapshot_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory,
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 512,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('Volume snapshot failed for web: The disk ran out of space while writing');

      expect(outcome['detail']).toContain('restarted the previous container without starting a replacement');

      expect(warnings).toStrictEqual([`Could not check free disk space on ${volumeBackupDirectory} before backing up volumes for web: ENOSYS: function not implemented, statfs. Backing up anyway`]);

      expect(dependencies['engine']['createContainer']).not.toHaveBeenCalled();

      expect(dependencies['engine']['startContainer']).toHaveBeenCalledWith('old-id');

      expect(readdirSync(volumeBackupDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('falls back to a merge restore when the disk fills during the failed-update copy', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-capture-enospc-'));
    const folder: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Folder = join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['engine']['getContainerArchive'].mockImplementation(async (id, containerPath, destinationPath) => {
        events.push(`archive:${id}:${containerPath}`);

        if (id === 'new-id' && containerPath === '/var/lib/app/data') {
          throw new Error(`The disk ran out of space while writing ${destinationPath}`);
        }

        writeFileSync(destinationPath, `${id}:${containerPath}`);

        return 9;
      });

      dependencies['engine']['streamContainerLogs'].mockRejectedValueOnce(new Error(`The disk ran out of space while writing ${join(folder, 'container.log')}`));

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_FallsBackToAMergeRestoreWhenTheDiskFillsDuringTheFailedUpdateCopy_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 512,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toContain(`over the current volume contents because Outpost could not keep a copy of the failed update's volume data (Outpost could not save a copy of /var/lib/app/data: The disk ran out of space while writing ${join(folder, 'volume-1.tar')})`);

      expect(outcome['summary']).toBe('Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain');

      expect(dependencies['engine']['waitContainer']).not.toHaveBeenCalled();

      expect(events).toContain('start:old-id');

      expect(readdirSync(folder)).toStrictEqual(['README.txt']);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain(`No container.log. Outpost could not save the container's log: The disk ran out of space while writing ${join(folder, 'container.log')}.`);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps the previous container recoverable when the restore helper fails', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-helper-fail-'));
    const volumeBackupDirectory: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_VolumeBackupDirectory = join(tempDirectory, 'volume-backups');
    const folder: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Folder = join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T000000Z');
    const dependencies: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Fixture = createBackupFixture();

    try {
      recordEngineEvents(dependencies, events);

      dependencies['engine']['waitContainer'].mockImplementation(async (id, condition) => {
        events.push(`wait:${id}:${condition}`);

        return 1;
      });

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory,
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 10,
      }, dependencies);
      const stagingFolders: Tests_Recreate_RecreateContainer_KeepsThePreviousContainerRecoverableWhenTheRestoreHelperFails_StagingFolders = readdirSync(volumeBackupDirectory);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('volume restore failed for /config: the restore helper web-outpost-restore-20261024T000000Z-0 exited with code 1');

      expect(outcome['detail']).toContain('Previous container old-id was left stopped and is still named web-outpost-previous');

      expect(outcome['detail']).toContain(`a copy of the failed update's volume data is kept at ${folder}`);

      expect(events).toContain('remove:helper-1');

      expect(events).not.toContain('create:web-outpost-restore-20261024T000000Z-1');

      expect(events).not.toContain('start:old-id');

      expect(events).not.toContain('rename:old-id:web');

      expect(dependencies['engine']['putContainerArchive']).not.toHaveBeenCalled();

      expect(stagingFolders).toHaveLength(1);

      expect(existsSync(join(volumeBackupDirectory, stagingFolders[0] ?? '', 'PRESERVED.txt'))).toBe(true);

      expect(readFileSync(join(folder, 'README.txt'), 'utf-8')).toContain(`Outpost could not finish restoring the volumes. /config: the restore helper web-outpost-restore-20261024T000000Z-0 exited with code 1. The old container is stopped and named web-outpost-previous. The snapshots taken before the update are kept at ${join(volumeBackupDirectory, stagingFolders[0] ?? '')}. Restore them by hand, then rename the old container back to web and start it.`);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('restores exactly when the restore helper finishes before Outpost waits', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-helper-fast-'));
    const dependencies: Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Fixture = createBackupFixture();
    const finished: Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Finished = new Set();

    try {
      recordEngineEvents(dependencies, events);

      // Each helper exits as soon as it starts. Docker would already have removed a helper created with auto-remove.
      dependencies['engine']['startContainer'].mockImplementation(async (id) => {
        events.push(`start:${id}`);

        if (id.startsWith('helper-') === true) {
          finished.add(id);
        }

        return;
      });

      dependencies['engine']['waitContainer'].mockImplementation(async (id, condition) => {
        events.push(`wait:${id}:${condition}`);

        if (condition !== 'not-running' || finished.has(id) === false) {
          throw new Error(`Docker Engine API returned HTTP 404: No such container: ${id}`);
        }

        return 0;
      });

      queueBackupInspections(dependencies, fixture);

      const outcome: Tests_Recreate_RecreateContainer_RestoresExactlyWhenTheRestoreHelperFinishesBeforeOutpostWaits_Outcome = await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory: join(tempDirectory, 'failed-updates'),
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toContain('restored 2 volume snapshots exactly (/config, /var/lib/app/data)');

      expect(events.filter((event) => event.includes('helper-') === true)).toStrictEqual([
        'start:helper-1',
        'wait:helper-1:not-running',
        'remove:helper-1',
        'start:helper-2',
        'wait:helper-2:not-running',
        'remove:helper-2',
      ]);

      expect(dependencies['engine']['createContainer']).toHaveBeenCalledWith('web-outpost-restore-20261024T000000Z-0', expect.objectContaining({
        HostConfig: expect.objectContaining({ AutoRemove: false }),
      }));
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps only the newest three failed-update folders for the container', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-retention-'));
    const failedUpdateDirectory: Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_FailedUpdateDirectory = join(tempDirectory, 'failed-updates');
    const dependencies: Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Events = [];
    const fixture: Tests_Recreate_RecreateContainer_KeepsOnlyTheNewestThreeFailedUpdateFoldersForTheContainer_Fixture = createBackupFixture();

    try {
      for (const folderName of [
        'outpost-failedupdate-web-4b5e57f6-20261021T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261022T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261023T000000Z',
        'outpost-failedupdate-db-7bdc25d1-20261020T000000Z',
        'outpost-failedupdate-web-00000000-20261017T000000Z',
        'outpost-failedupdate-web-00000000-20261018T000000Z',
        'outpost-failedupdate-web-00000000-20261019T000000Z',
        'outpost-failedupdate-web-00000000-20261020T000000Z',
      ]) {
        mkdirSync(join(failedUpdateDirectory, folderName), { recursive: true });
      }

      recordEngineEvents(dependencies, events);

      queueBackupInspections(dependencies, fixture);

      await recreateContainer(fixture['container'], undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        failedUpdateDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(readdirSync(failedUpdateDirectory).sort()).toStrictEqual([
        'outpost-failedupdate-db-7bdc25d1-20261020T000000Z',
        'outpost-failedupdate-web-00000000-20261017T000000Z',
        'outpost-failedupdate-web-00000000-20261018T000000Z',
        'outpost-failedupdate-web-00000000-20261019T000000Z',
        'outpost-failedupdate-web-00000000-20261020T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261022T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261023T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261024T000000Z',
      ]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('fails before stopping when restore is not possible', async () => {
    const fixture: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Fixture = createBackupFixture();
    const bindContainer: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Container = {
      ...fixture['container'],
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/media' },
      },
      Mounts: [{
        Type: 'bind',
        Source: '/mnt/media',
        Destination: '/media',
        RW: true,
      }],
    };
    const bindDependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Dependencies = createDependencies();
    const noSelfDependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Dependencies = createDependencies();
    const selfErrorDependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Dependencies = createDependencies();
    const sharedVolumeDependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Dependencies = createDependencies();
    const options: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenRestoreIsNotPossible_Options = {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
      selfId: 'outpost-id',
      volumeBackupDirectory: '/config/volume-backups',
      failedUpdateDirectory: '/config/failed-updates',
    };

    bindDependencies['engine']['inspectContainer'].mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'));

    noSelfDependencies['engine']['inspectContainer'].mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'));

    selfErrorDependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 500: busy'));

    sharedVolumeDependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...outpostSelf,
        Mounts: [{
          Type: 'volume',
          Name: 'web-data',
          Destination: '/config',
          RW: true,
        }],
      });

    expect(await recreateContainer(bindContainer, undefined, 'nginx:2', options, bindDependencies)).toStrictEqual({
      status: 'failed',
      detail: 'Invalid io.cbnventures.outpost.backup-volumes path "/media" on web: it is a bind mount (a host folder), and only Docker volumes can be backed up. Host folders are never backed up. Outpost did not stop or remove any container',
    });

    expect(await recreateContainer(fixture['container'], undefined, 'nginx:2', {
      ...options,
      selfId: undefined,
    }, noSelfDependencies)).toStrictEqual({
      status: 'failed',
      detail: 'Cannot back up volumes for web because Outpost could not find its own container, which it needs to restore volumes. Outpost did not stop or remove any container',
    });

    expect(await recreateContainer(fixture['container'], undefined, 'nginx:2', options, selfErrorDependencies)).toStrictEqual({
      status: 'failed',
      detail: 'Cannot back up volumes for web because Outpost could not inspect its own container: Docker Engine API returned HTTP 500: busy. Outpost did not stop or remove any container',
    });

    expect(await recreateContainer(fixture['container'], undefined, 'nginx:2', options, sharedVolumeDependencies)).toStrictEqual({
      status: 'failed',
      detail: 'Invalid io.cbnventures.outpost.backup-volumes path "/var/lib/app/data" on web: volume web-data also holds Outpost\'s own data, so Outpost cannot back it up. Outpost did not stop or remove any container',
    });

    for (const checked of [
      bindDependencies,
      noSelfDependencies,
      selfErrorDependencies,
      sharedVolumeDependencies,
    ]) {
      expect(checked['engine']['stopContainer']).not.toHaveBeenCalled();
    }

    return;
  });

  it('preserves staged volume snapshots when restore fails during rollback', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-rbfail-'));
    const dependencies: Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['putContainerArchive'].mockRejectedValueOnce(new Error('disk full'));

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_PreservesStagedVolumeSnapshotsWhenRestoreFailsDuringRollback_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('volume restore failed');

      expect(outcome['detail']).toContain('Previous container old-id was left stopped and is still named web-outpost-previous');

      expect(outcome['detail']).toContain(tempDirectory);

      expect(dependencies['engine']['startContainer']).not.toHaveBeenCalledWith('old-id');

      expect(outcome['detail']).not.toContain('recovery note could not be written');

      expect(readdirSync(tempDirectory).length).toBe(1);

      expect(existsSync(join(tempDirectory, readdirSync(tempDirectory)[0] ?? '', 'PRESERVED.txt'))).toBe(true);

      expect(readFileSync(join(tempDirectory, readdirSync(tempDirectory)[0] ?? '', 'PRESERVED.txt'), 'utf-8')).toBe('Outpost kept these volume snapshot archives because the rollback did not finish. Restore them by hand if needed, then delete this folder.\n');

      expect(writeFileSync).toHaveBeenCalledWith(expect.stringContaining('PRESERVED.txt'), expect.any(String), {
        flag: 'wx',
        mode: parseInt('600', 8),
      });
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('reports preserved staged volume snapshots when removing the replacement fails during rollback', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-rmfail-'));
    const dependencies: Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['removeContainer'].mockRejectedValueOnce(new Error('device busy'));

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_ReportsPreservedStagedVolumeSnapshotsWhenRemovingTheReplacementFailsDuringRollback_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('rollback failed: device busy');

      expect(outcome['detail']).toContain(`staged snapshot archives were preserved at ${tempDirectory}`);

      expect(dependencies['engine']['putContainerArchive']).not.toHaveBeenCalled();

      expect(outcome['detail']).not.toContain('recovery note could not be written');

      expect(readdirSync(tempDirectory).length).toBe(1);

      expect(existsSync(join(tempDirectory, readdirSync(tempDirectory)[0] ?? '', 'PRESERVED.txt'))).toBe(true);

      expect(readFileSync(join(tempDirectory, readdirSync(tempDirectory)[0] ?? '', 'PRESERVED.txt'), 'utf-8')).toBe('Outpost kept these volume snapshot archives because the rollback did not finish. Restore them by hand if needed, then delete this folder.\n');

      expect(writeFileSync).toHaveBeenCalledWith(expect.stringContaining('PRESERVED.txt'), expect.any(String), {
        flag: 'wx',
        mode: parseInt('600', 8),
      });
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('discards volume snapshots without restoring when the replacement never started', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-nostart-'));
    const dependencies: Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Dependencies = createDependencies();
    const events: Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Events = [];
    const container: Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };

    try {
      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['createContainer'].mockRejectedValueOnce(new Error('create failed'));

      dependencies['engine']['renameContainer'].mockImplementation(async (id, name) => {
        events.push(`rename:${id}:${name}`);

        return;
      });

      dependencies['engine']['startContainer'].mockImplementation(async (id) => {
        events.push(`start:${id}`);

        return;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf);

      const outcome: Tests_Recreate_RecreateContainer_DiscardsVolumeSnapshotsWithoutRestoringWhenTheReplacementNeverStarted_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toBe('create failed; rolled back to the previous container');

      expect(dependencies['engine']['putContainerArchive']).not.toHaveBeenCalled();

      expect(events).toStrictEqual([
        'rename:old-id:web-outpost-previous',
        'rename:old-id:web',
        'start:old-id',
      ]);

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps the update when staging cleanup fails after a healthy update', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-cleanok-'));
    const warnings: Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'healthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'rmSyncError', new Error('EACCES: permission denied'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_KeepsTheUpdateWhenStagingCleanupFailsAfterAHealthyUpdate_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('updated');

      expect(outcome['detail']).toContain('snapshotted 1 volume (/config)');

      expect(dependencies['engine']['removeContainer']).toHaveBeenCalledExactlyOnceWith('old-id');

      expect(warnings).toHaveLength(1);

      expect(warnings[0]).toContain(`Could not remove volume backup staging folder ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-')}`);

      expect(warnings[0]).toContain(': EACCES: permission denied');
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('restarts the old container when staging cleanup fails after a snapshot failure', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-cleansnap-'));
    const warnings: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'rmSyncError', new Error('EACCES: permission denied'));

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf);

      dependencies['engine']['getContainerArchive'].mockRejectedValueOnce(new Error('Volume archive for "/config" exceeded the maximum backup size limit'));

      const outcome: Tests_Recreate_RecreateContainer_RestartsTheOldContainerWhenStagingCleanupFailsAfterASnapshotFailure_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('restarted the previous container without starting a replacement');

      expect(dependencies['engine']['startContainer']).toHaveBeenCalledExactlyOnceWith('old-id');

      expect(dependencies['engine']['createContainer']).not.toHaveBeenCalled();

      expect(warnings).toHaveLength(1);

      expect(warnings[0]).toContain(`Could not remove volume backup staging folder ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-')}`);

      expect(warnings[0]).toContain(': EACCES: permission denied');
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('keeps the replacement when staging cleanup fails with rollback disabled', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-cleankeep-'));
    const warnings: Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'rmSyncError', new Error('EACCES: permission denied'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_KeepsTheReplacementWhenStagingCleanupFailsWithRollbackDisabled_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies, false);

      expect(outcome['status']).toBe('kept-unhealthy');

      expect(dependencies['engine']['renameContainer']).toHaveBeenLastCalledWith('old-id', 'web-outpost-kept-20261024T000000Z');

      expect(dependencies['engine']['removeContainer']).not.toHaveBeenCalled();

      expect(warnings).toHaveLength(1);

      expect(warnings[0]).toContain(`Could not remove volume backup staging folder ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-')}`);

      expect(warnings[0]).toContain(': EACCES: permission denied');
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('rolls back when staging cleanup fails before the replacement started', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-cleannostart-'));
    const warnings: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Dependencies = createDependencies();
    const container: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'rmSyncError', new Error('EACCES: permission denied'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['createContainer'].mockRejectedValueOnce(new Error('create failed'));

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf);

      const outcome: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsBeforeTheReplacementStarted_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome).toStrictEqual({
        status: 'rolled-back',
        detail: 'create failed; rolled back to the previous container',
      });

      expect(dependencies['engine']['renameContainer']).toHaveBeenLastCalledWith('old-id', 'web');

      expect(dependencies['engine']['startContainer']).toHaveBeenCalledExactlyOnceWith('old-id');

      expect(warnings).toStrictEqual([]);
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('rolls back when staging cleanup fails after restoring snapshots', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-cleanrestore-'));
    const warnings: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'rmSyncError', new Error('EACCES: permission denied'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_RollsBackWhenStagingCleanupFailsAfterRestoringSnapshots_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('rolled-back');

      expect(outcome['detail']).toContain('restored 1 volume snapshot (/config)');

      expect(dependencies['engine']['putContainerArchive']).toHaveBeenCalledExactlyOnceWith('old-id', '/', expect.stringContaining('volume-0.tar'));

      expect(dependencies['engine']['startContainer']).toHaveBeenLastCalledWith('old-id');

      expect(warnings.filter((warning) => warning.startsWith('Could not remove volume backup staging folder'))).toHaveLength(1);
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('still reports preserved snapshots when the recovery note cannot be written', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-note-'));
    const warnings: Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'writeFileSyncError', new Error('ENOSPC: no space left on device'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['putContainerArchive'].mockRejectedValueOnce(new Error('restore failed'));

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_StillReportsPreservedSnapshotsWhenTheRecoveryNoteCannotBeWritten_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain(`staged snapshot archives were preserved at ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-')}`);

      expect(outcome['detail'].endsWith('; the recovery note could not be written, so a restart after the grace period may remove this folder')).toBe(true);

      expect(warnings.filter((warning) => warning.startsWith('Could not mark volume backup staging folder'))).toHaveLength(1);

      expect(warnings.find((warning) => warning.startsWith('Could not mark volume backup staging folder'))).toContain(': ENOSPC: no space left on device');
    } finally {
      Reflect.set(fsMocks, 'writeFileSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('flags the unwritten recovery note when removing the replacement fails during rollback', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-rmnote-'));
    const warnings: Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'writeFileSyncError', new Error('EACCES: permission denied'));

      dependencies['engine']['removeContainer'].mockRejectedValueOnce(new Error('device busy'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_FlagsTheUnwrittenRecoveryNoteWhenRemovingTheReplacementFailsDuringRollback_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain('rollback failed: device busy');

      expect(outcome['detail']).toContain(`staged snapshot archives were preserved at ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-')}`);

      expect(outcome['detail'].endsWith('; the recovery note could not be written, so a restart after the grace period may remove this folder')).toBe(true);

      expect(warnings.find((warning) => warning.startsWith('Could not mark volume backup staging folder'))).toContain(': EACCES: permission denied');
    } finally {
      Reflect.set(fsMocks, 'writeFileSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('treats an existing recovery note as written', async () => {
    const tempDirectory: Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-recreate-exists-'));
    const warnings: Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Warnings = [];
    const dependencies: Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        warnings.push(message);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: {
        Image: 'nginx:1',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
      },
      HostConfig: {
        AutoRemove: false,
        NetworkMode: 'bridge',
      },
      Mounts: [{
        Type: 'volume',
        Name: 'web-config',
        Destination: '/config',
        RW: true,
      }],
      NetworkSettings: { Networks: { bridge: {} } },
      RestartCount: 0,
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };

    try {
      Reflect.set(fsMocks, 'writeFileSyncError', Object.assign(new Error('EEXIST: file already exists'), { code: 'EEXIST' }));

      dependencies['engine']['putContainerArchive'].mockRejectedValueOnce(new Error('restore failed'));

      dependencies['engine']['getContainerArchive'].mockImplementation(async (_id, _path, destinationPath) => {
        writeFileSync(destinationPath, 'tar-bytes');

        return 9;
      });

      dependencies['engine']['inspectContainer']
        .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
        .mockResolvedValueOnce(outpostSelf)
        .mockResolvedValueOnce({
          ...replacement,
          State: {
            Running: false,
            Status: 'created',
          },
        })
        .mockResolvedValueOnce(replacement);

      const outcome: Tests_Recreate_RecreateContainer_TreatsAnExistingRecoveryNoteAsWritten_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
        healthTimeoutSeconds: 30,
        settleSeconds: 2,
        stopTimeoutSeconds: 10,
        selfId: 'outpost-id',
        volumeBackupDirectory: tempDirectory,
        volumeBackupMaxMib: 10,
      }, dependencies);

      expect(outcome['status']).toBe('failed');

      expect(outcome['detail']).toContain(`staged snapshot archives were preserved at ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-')}`);

      expect(outcome['detail']).not.toContain('recovery note could not be written');

      expect(warnings.filter((warning) => warning.startsWith('Could not mark volume backup staging folder'))).toHaveLength(0);
    } finally {
      Reflect.set(fsMocks, 'writeFileSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});
