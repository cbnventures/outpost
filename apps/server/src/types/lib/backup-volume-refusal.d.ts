/**
 * Lib - Backup Volume Refusal.
 *
 * @since 1.3.0
 */
export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Name = string;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Path = string;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount_Eligible = boolean;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount_Reason = string | undefined;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount = {
  eligible: Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount_Eligible;
  reason?: Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount_Reason;
} | undefined;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Returns = string | undefined;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_Reason = string;

export type Lib_BackupVolumeRefusal_BackupVolumeRefusal_ReasonText = string;
