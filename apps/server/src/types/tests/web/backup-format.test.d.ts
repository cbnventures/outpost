import type { Web_Backup_Document } from '../../web/backup.d.ts';

export type Tests_Web_BackupFormatTest_Document = Web_Backup_Document;
export type Tests_Web_BackupFormatTest_UnknownDocument = Record<string, unknown>;
export type Tests_Web_BackupFormatTest_Notification = Record<string, unknown>;
export type Tests_Web_BackupFormatTest_IssuesFor_Overrides = Record<string, unknown>;
export type Tests_Web_BackupFormatTest_IssuesFor_Returns = string[];
export type Tests_Web_BackupFormatTest_IssuesFor = (overrides: Tests_Web_BackupFormatTest_IssuesFor_Overrides) => Tests_Web_BackupFormatTest_IssuesFor_Returns;
export type Tests_Web_BackupFormatTest_IssuesFor_Result = ReturnType<typeof import('../../../web/backup-format.ts').backupDocumentSchema.safeParse>;
