import type {
  Dispatch,
  ReactElement,
  SetStateAction,
} from 'react';

import type {
  Web_Api_BackupVolumeMount,
  Web_Api_Container,
} from '@/types/web/api.d.ts';

/**
 * Backup Volumes Dialog - Backup Volumes Dialog.
 *
 * @since 1.3.0
 */
export type Web_BackupVolumesDialog_BackupVolumesDialog_Returns = ReactElement;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Container = Web_Api_Container;

export type Web_BackupVolumesDialog_BackupVolumesDialog_OnCancel = () => void;

export type Web_BackupVolumesDialog_BackupVolumesDialog_OnSave = (paths: string[]) => Promise<void>;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Mounts = Web_Api_BackupVolumeMount[];

export type Web_BackupVolumesDialog_BackupVolumesDialog_IdPrefix = string;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Chosen = string[];

export type Web_BackupVolumesDialog_BackupVolumesDialog_ChosenState = [string[], Dispatch<SetStateAction<string[]>>];

export type Web_BackupVolumesDialog_BackupVolumesDialog_SetChosen = Dispatch<SetStateAction<string[]>>;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Busy = boolean;

export type Web_BackupVolumesDialog_BackupVolumesDialog_BusyState = [boolean, Dispatch<SetStateAction<boolean>>];

export type Web_BackupVolumesDialog_BackupVolumesDialog_SetBusy = Dispatch<SetStateAction<boolean>>;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Error = string;

export type Web_BackupVolumesDialog_BackupVolumesDialog_ErrorState = [string, Dispatch<SetStateAction<string>>];

export type Web_BackupVolumesDialog_BackupVolumesDialog_SetError = Dispatch<SetStateAction<string>>;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Path = string;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Checked = boolean;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Returns = void;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Toggle = (path: Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Path, checked: Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Checked) => Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Returns;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Save_Returns = Promise<void>;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Save = () => Web_BackupVolumesDialog_BackupVolumesDialog_Save_Returns;

export type Web_BackupVolumesDialog_BackupVolumesDialog_NoteId = string;

export type Web_BackupVolumesDialog_BackupVolumesDialog_Row = Web_BackupVolumesDialog_DescribeBackupVolumeRow_Returns;

/**
 * Backup Volumes Dialog - Describe Backup Volume Row.
 *
 * @since 1.3.0
 */
export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Mount = Web_Api_BackupVolumeMount;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Chosen = string[];

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Busy = boolean;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Returns = {
  checked: boolean;
  disabled: boolean;
  note: string;
  unavailable: boolean;
};

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Locked = boolean;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Checked = boolean;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_StaleChoice = boolean;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Unavailable = boolean;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_Reason = string;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_ShownReason = string;

export type Web_BackupVolumesDialog_DescribeBackupVolumeRow_NoteParts = string[];
