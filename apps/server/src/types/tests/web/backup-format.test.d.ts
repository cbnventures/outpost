import type { Web_Backup_Document } from '../../web/backup.d.ts';

/**
 * Backup Format - Browser Backup Format - Accepts A Volume Backup Limit Of 1 TiB And Rejects A Larger One.
 *
 * @since 1.3.0
 */
export type Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOne_LargestDocument = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOne_OversizedDocument = Record<string, unknown>;

/**
 * Backup Format - Browser Backup Format - Accepts The Backup Volumes Setting In The Settings Section And Describes It.
 *
 * @since 1.3.0
 */
export type Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_WithSelections = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_BadPath = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_AcceptsTheBackupVolumesSettingInTheSettingsSectionAndDescribesIt_BadName = Record<string, unknown>;

/**
 * Backup Format - Browser Backup Format - Names A Refused File And Its First Problem In Plain Words.
 *
 * @since 1.3.0
 */
export type Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_OversizedDocument = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_WrongTypeDocument = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_UnknownTopLevel = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_EmptyDocument = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_ExtraSecretDocument = Record<string, unknown>;

export type Tests_Web_BackupFormat_BrowserBackupFormat_NamesARefusedFileAndItsFirstProblemInPlainWords_LongKeyDocument = Record<string, unknown>;

/**
 * Backup Format.
 *
 * @since 1.1.0
 */
export type Tests_Web_BackupFormatTest_Document = Web_Backup_Document;

export type Tests_Web_BackupFormatTest_UnknownDocument = Record<string, unknown>;

export type Tests_Web_BackupFormatTest_Notification = Record<string, unknown>;

export type Tests_Web_BackupFormatTest_IssuesFor_Overrides = Record<string, unknown>;

export type Tests_Web_BackupFormatTest_IssuesFor_Returns = string[];

export type Tests_Web_BackupFormatTest_IssuesFor = (overrides: Tests_Web_BackupFormatTest_IssuesFor_Overrides) => Tests_Web_BackupFormatTest_IssuesFor_Returns;

export type Tests_Web_BackupFormatTest_IssuesFor_Result = ReturnType<typeof import('../../../web/backup-format.ts').backupDocumentSchema.safeParse>;
