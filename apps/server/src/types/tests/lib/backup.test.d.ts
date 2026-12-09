import type { GrantStore } from '../../../lib/backup.js';
import type {
  Lib_Backup_Document,
  Lib_Backup_Grant,
} from '../../lib/backup.d.ts';

export type Tests_Lib_BackupTest_Document = Lib_Backup_Document;
export type Tests_Lib_BackupTest_Grant = Lib_Backup_Grant;
export type Tests_Lib_BackupTest_Now = number;
export type Tests_Lib_BackupTest_Store = GrantStore;
export type Tests_Lib_BackupTest_UnknownDocument = Record<string, unknown>;
export type Tests_Lib_BackupTest_Notification = Record<string, unknown>;
export type Tests_Lib_BackupTest_NotificationCases = {
  expected: string;
  overrides: Record<string, unknown>;
}[];
export type Tests_Lib_BackupTest_NotificationResult = ReturnType<typeof import('../../../lib/backup.js').backupDocumentSchema.safeParse>;
