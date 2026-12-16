import type { Mock } from 'vitest';

import type {
  Web_Api_Container,
  Web_Api_Overview,
} from '../../web/api.d.ts';
import type { Web_Components_UpdateConfirmationDialog_Props } from '../../web/components.d.ts';

/**
 * Containers View.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_ContainersView_FlagsEachChosenPathThatCannotBeBackedUpOnTheRow_Container = Web_Api_Container;

export type Tests_Web_ContainersView_ContainersView_FlagsEachChosenPathThatCannotBeBackedUpOnTheRow_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Container = Web_Api_Container;

export type Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Html = string;

/**
 * Containers View.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Container = Web_Api_Container;

export type Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Html = string;

/**
 * Containers View.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Containers = Web_Api_Container[];

export type Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Containers = Web_Api_Container[];

export type Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Container = Web_Api_Container;

export type Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ImageName_WrapsOnlyAfterImageDelimiters_Html = string;

/**
 * Containers View - Update all confirmation dialog - Counts only containers Outpost can update and names the ones it skips.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_Containers = Web_Api_Container[];

export type Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_ViewHtml = string;

export type Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_DialogHtml = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_Html = string;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_OnCancel = Mock<Web_Components_UpdateConfirmationDialog_Props['onCancel']>;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_OnConfirm = Mock<Web_Components_UpdateConfirmationDialog_Props['onConfirm']>;

/**
 * Containers View - Update confirmation dialog - Explains what a database update risks without backup volumes.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_ExplainsWhatADatabaseUpdateRisksWithoutBackupVolumes_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_ExplainsWhatADatabaseUpdateRisksWithoutBackupVolumes_Html = string;

/**
 * Containers View - Update confirmation dialog - Lists only the volumes Outpost can copy and blocks the update until the others are removed.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_Html = string;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_DescribedBy = string;

/**
 * Containers View - Update confirmation dialog - Names only the label when the row has no Backup volumes button.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_NamesOnlyTheLabelWhenTheRowHasNoBackupVolumesButton_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_NamesOnlyTheLabelWhenTheRowHasNoBackupVolumesButton_Html = string;

/**
 * Containers View - Update confirmation dialog - Says nothing is restored when rollback is off for backup volumes.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_SaysNothingIsRestoredWhenRollbackIsOffForBackupVolumes_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_SaysNothingIsRestoredWhenRollbackIsOffForBackupVolumes_Html = string;

/**
 * Containers View - Update confirmation dialog - Says the replacement is kept when rollback is turned off.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_SaysTheReplacementIsKeptWhenRollbackIsTurnedOff_Container = Web_Api_Container;

/**
 * Containers View - Update confirmation dialog - Warns about rollback scope, backup volumes, and database images.
 *
 * @since 1.3.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_Html = string;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_DescribedBy = string;
