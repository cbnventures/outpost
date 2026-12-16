import type {
  Dispatch,
  ReactElement,
  SetStateAction,
} from 'react';

import type {
  Web_Api_BackupVolumeMount,
  Web_Api_Container,
  Web_Api_Overview,
} from '@/types/web/api.d.ts';
import type {
  Web_Components_StartCheck,
  Web_Components_StartUpdate,
} from '@/types/web/components.d.ts';

/**
 * Containers View.
 *
 * @since 1.2.1
 */
export type Web_ContainersView_ActionLabel_Container = Web_Api_Container;
export type Web_ContainersView_ActionLabel_Checking = boolean;
export type Web_ContainersView_ActionLabel_Updating = boolean;
export type Web_ContainersView_ActionLabel_Returns = string;

/**
 * Containers View.
 *
 * @since 1.2.1
 */
export type Web_ContainersView_ContainersView_Returns = ReactElement;
export type Web_ContainersView_ContainersView_Containers = Web_Api_Container[] | null;
export type Web_ContainersView_ContainersView_Error = unknown;
export type Web_ContainersView_ContainersView_OnRefresh = () => Promise<void>;
export type Web_ContainersView_ContainersView_OnStartCheck = Web_Components_StartCheck;
export type Web_ContainersView_ContainersView_OnStartUpdate = Web_Components_StartUpdate;
export type Web_ContainersView_ContainersView_Overview = Web_Api_Overview | null;
export type Web_ContainersView_ContainersView_BusyState = [boolean, Dispatch<SetStateAction<boolean>>];
export type Web_ContainersView_ContainersView_Busy = boolean;
export type Web_ContainersView_ContainersView_SetBusy = Dispatch<SetStateAction<boolean>>;
export type Web_ContainersView_ContainersView_CheckingState = [string, Dispatch<SetStateAction<string>>];
export type Web_ContainersView_ContainersView_Checking = string;
export type Web_ContainersView_ContainersView_SetChecking = Dispatch<SetStateAction<string>>;
export type Web_ContainersView_ContainersView_UpdatingState = [string, Dispatch<SetStateAction<string>>];
export type Web_ContainersView_ContainersView_Updating = string;
export type Web_ContainersView_ContainersView_SetUpdating = Dispatch<SetStateAction<string>>;
export type Web_ContainersView_ContainersView_ActionErrorState = [string, Dispatch<SetStateAction<string>>];
export type Web_ContainersView_ContainersView_ActionError = string;
export type Web_ContainersView_ContainersView_SetActionError = Dispatch<SetStateAction<string>>;
export type Web_ContainersView_ContainersView_ConfirmingUpdateState = [Web_Api_Container | null, Dispatch<SetStateAction<Web_Api_Container | null>>];
export type Web_ContainersView_ContainersView_ConfirmingUpdate = Web_Api_Container | null;
export type Web_ContainersView_ContainersView_SetConfirmingUpdate = Dispatch<SetStateAction<Web_Api_Container | null>>;
export type Web_ContainersView_ContainersView_ConfirmingUpdateAllState = [boolean, Dispatch<SetStateAction<boolean>>];
export type Web_ContainersView_ContainersView_ConfirmingUpdateAll = boolean;
export type Web_ContainersView_ContainersView_SetConfirmingUpdateAll = Dispatch<SetStateAction<boolean>>;
export type Web_ContainersView_ContainersView_Running = boolean;
export type Web_ContainersView_ContainersView_Check_Container = Web_Api_Container;
export type Web_ContainersView_ContainersView_Check_Returns = Promise<void>;
export type Web_ContainersView_ContainersView_Check = (container: Web_ContainersView_ContainersView_Check_Container) => Web_ContainersView_ContainersView_Check_Returns;
export type Web_ContainersView_ContainersView_Update_Container = Web_Api_Container;
export type Web_ContainersView_ContainersView_Update_Rollback = boolean;
export type Web_ContainersView_ContainersView_Update_Returns = Promise<void>;
export type Web_ContainersView_ContainersView_Update = (container?: Web_ContainersView_ContainersView_Update_Container, rollback?: Web_ContainersView_ContainersView_Update_Rollback) => Web_ContainersView_ContainersView_Update_Returns;
export type Web_ContainersView_ContainersView_Refresh_Returns = Promise<void>;
export type Web_ContainersView_ContainersView_Refresh = () => Web_ContainersView_ContainersView_Refresh_Returns;
export type Web_ContainersView_ContainersView_AvailableCount = number;
export type Web_ContainersView_ContainersView_Content = ReactElement | null;
export type Web_ContainersView_ContainersView_ConfirmedContainer = Web_Api_Container;

/**
 * Containers View.
 *
 * @since 1.2.1
 */
export type Web_ContainersView_LastResult_Returns = ReactElement;
export type Web_ContainersView_LastResult_Container = Web_Api_Container;
export type Web_ContainersView_LastResult_Status = Web_Api_Container['lastStatus'];
export type Web_ContainersView_LastResult_Detail = Web_Api_Container['lastDetail'];
export type Web_ContainersView_LastResult_CheckedVerb = string;
export type Web_ContainersView_LastResult_DetailNote = ReactElement | null;

/**
 * Containers View.
 *
 * @since 1.2.1
 */
export type Web_ContainersView_Managed_Returns = ReactElement;
export type Web_ContainersView_Managed_Container = Web_Api_Container;
export type Web_ContainersView_Managed_DatabaseProtected = boolean;
export type Web_ContainersView_Managed_BackupVolumes = string[];

/**
 * Containers View.
 *
 * @since 1.2.1
 */
export type Web_ContainersView_ManagedNote_Container = Web_Api_Container;
export type Web_ContainersView_ManagedNote_Returns = string;

/**
 * Containers View.
 *
 * @since 1.2.1
 */
export type Web_ContainersView_UpdateConfirmationDialog_Returns = ReactElement;
export type Web_ContainersView_UpdateConfirmationDialog_Container = Web_Api_Container;
export type Web_ContainersView_UpdateConfirmationDialog_OnCancel = () => void;
export type Web_ContainersView_UpdateConfirmationDialog_OnConfirm = (rollback: boolean) => void;
export type Web_ContainersView_UpdateConfirmationDialog_HasBackupVolumesButton = boolean;
export type Web_ContainersView_UpdateConfirmationDialog_KeepNewContainerState = [boolean, Dispatch<SetStateAction<boolean>>];
export type Web_ContainersView_UpdateConfirmationDialog_KeepNewContainer = boolean;
export type Web_ContainersView_UpdateConfirmationDialog_SetKeepNewContainer = Dispatch<SetStateAction<boolean>>;
export type Web_ContainersView_UpdateConfirmationDialog_Held = boolean;
export type Web_ContainersView_UpdateConfirmationDialog_Blocked = Web_Api_BackupVolumeMount[];
export type Web_ContainersView_UpdateConfirmationDialog_BackupVolumes = string[];
export type Web_ContainersView_UpdateConfirmationDialog_DatabaseImage = boolean;

export type Web_ContainersView_UpdateConfirmationDialog_RollbackOff = boolean;

export type Web_ContainersView_UpdateConfirmationDialog_NoteId = string;

export type Web_ContainersView_UpdateConfirmationDialog_DescribedBy = string[];

export type Web_ContainersView_UpdateConfirmationDialog_BackupNote = string;

export type Web_ContainersView_UpdateConfirmationDialog_DatabaseNote = string;
export type Web_ContainersView_UpdateConfirmationDialog_BlockedNote = string;
export type Web_ContainersView_UpdateConfirmationDialog_Message = string;

/**
 * Containers View - Backup Volume Reason.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_BackupVolumeReason_Reason = string;

export type Web_ContainersView_BackupVolumeReason_Returns = string;

export type Web_ContainersView_BackupVolumeReason_ShortReason = string;

/**
 * Containers View - Blocked Backup Volumes.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_BlockedBackupVolumes_Container = Web_Api_Container;

export type Web_ContainersView_BlockedBackupVolumes_Returns = Web_Api_BackupVolumeMount[];

/**
 * Containers View - Blocked Fix List.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_BlockedFixList_Blocked = Web_Api_BackupVolumeMount[];

export type Web_ContainersView_BlockedFixList_Returns = string;

export type Web_ContainersView_BlockedFixList_Fix = string;

/**
 * Containers View - Update All Summary.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_UpdateAllSummary_Containers = Web_Api_Container[] | null;

export type Web_ContainersView_UpdateAllSummary_Returns_Count = number;

export type Web_ContainersView_UpdateAllSummary_Returns_Skipped = string[];

export type Web_ContainersView_UpdateAllSummary_Returns = {
  count: Web_ContainersView_UpdateAllSummary_Returns_Count;
  skipped: Web_ContainersView_UpdateAllSummary_Returns_Skipped;
};

export type Web_ContainersView_UpdateAllSummary_Available = Web_Api_Container[];

export type Web_ContainersView_UpdateAllSummary_Skipped = Web_Api_Container[];

/**
 * Containers View - Update All Confirm Dialog.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_UpdateAllConfirmDialog_Returns = ReactElement;

export type Web_ContainersView_UpdateAllConfirmDialog_OnCancel = () => void;

export type Web_ContainersView_UpdateAllConfirmDialog_OnConfirm = () => void;

export type Web_ContainersView_UpdateAllConfirmDialog_Open = boolean;

export type Web_ContainersView_UpdateAllConfirmDialog_Skipped = string[];

export type Web_ContainersView_UpdateAllConfirmDialog_SkippedNoteId = string;

/**
 * Containers View - Backup Volume Entries.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_BackupVolumeEntries_Container = Web_Api_Container;

export type Web_ContainersView_BackupVolumeEntries_Returns_Entry_Path = string;

export type Web_ContainersView_BackupVolumeEntries_Returns_Entry_Note = string | undefined;

export type Web_ContainersView_BackupVolumeEntries_Returns_Entry = {
  path: Web_ContainersView_BackupVolumeEntries_Returns_Entry_Path;
  note: Web_ContainersView_BackupVolumeEntries_Returns_Entry_Note;
};

export type Web_ContainersView_BackupVolumeEntries_Returns = Web_ContainersView_BackupVolumeEntries_Returns_Entry[];

export type Web_ContainersView_BackupVolumeEntries_Mount = Web_Api_BackupVolumeMount | undefined;

export type Web_ContainersView_BackupVolumeEntries_Reason = string | undefined;

export type Web_ContainersView_BackupVolumeEntries_Problem = string | undefined;

/**
 * Containers View - Backup Volume Text.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_BackupVolumeText_Container = Web_Api_Container;

export type Web_ContainersView_BackupVolumeText_Returns = string;

/**
 * Containers View - Update Confirmation Message.
 *
 * @since 1.3.0
 */
export type Web_ContainersView_UpdateConfirmationMessage_Container = Web_Api_Container;

export type Web_ContainersView_UpdateConfirmationMessage_KeepNewContainer = boolean;

export type Web_ContainersView_UpdateConfirmationMessage_Returns = string;

export type Web_ContainersView_ContainersView_OnSaveBackupVolumes = ((name: string, paths: string[]) => Promise<void>) | undefined;

export type Web_ContainersView_ContainersView_EditingBackupVolumes = Web_Api_Container | null;

export type Web_ContainersView_ContainersView_EditingBackupVolumesState = [Web_Api_Container | null, Dispatch<SetStateAction<Web_Api_Container | null>>];

export type Web_ContainersView_ContainersView_SetEditingBackupVolumes = Dispatch<SetStateAction<Web_Api_Container | null>>;
