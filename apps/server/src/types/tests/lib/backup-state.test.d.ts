// eslint-disable-next-line n/no-unsupported-features/node-builtins -- The image's Node.js release ships node:sqlite, but the rule still marks it experimental.
import type { DatabaseSync } from 'node:sqlite';

import type { Runner as State } from '../../../lib/state.js';
import type {
  Lib_Backup_Document,
  Lib_Backup_ImportResult,
} from '../../lib/backup.d.ts';
import type {
  Lib_State_Runner_CreateToken_Returns,
  Lib_State_Runner_PrepareSetupClaim_Returns,
} from '../../lib/state.d.ts';
import type { Shared_RuntimeSettings } from '../../shared.d.ts';

export type Tests_Lib_BackupStateTest_Directory = string;
export type Tests_Lib_BackupStateTest_State = State;
export type Tests_Lib_BackupStateTest_Settings = Shared_RuntimeSettings;
export type Tests_Lib_BackupStateTest_Document = Lib_Backup_Document;
export type Tests_Lib_BackupStateTest_Result = Lib_Backup_ImportResult;
export type Tests_Lib_BackupStateTest_Serialized = string;
export type Tests_Lib_BackupStateTest_CreatedToken = Lib_State_Runner_CreateToken_Returns;
export type Tests_Lib_BackupStateTest_SetupClaim = Lib_State_Runner_PrepareSetupClaim_Returns;
export type Tests_Lib_BackupStateTest_Database = DatabaseSync;
