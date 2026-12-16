import type { z } from 'zod';

import type { Web_Api_Schema } from '@/types/web/api.d.ts';
import type { Web_Backup_Document } from '@/types/web/backup.d.ts';
import type { Web_Notifications_ServiceDefinition } from '@/types/web/notifications.d.ts';

/**
 * Backup Format.
 *
 * @since 1.2.1
 */
export type Web_BackupFormat_BackupDocumentSchema = Web_Api_Schema<Web_Backup_Document>;
export type Web_BackupFormat_BackupDocumentSchema_Groups = string[][];

/**
 * Backup Format.
 *
 * @since 1.2.1
 */
export type Web_BackupFormat_NotificationSchema_Service = Web_Notifications_ServiceDefinition | undefined;
export type Web_BackupFormat_NotificationSchema_PlainKeys = Set<string>;
export type Web_BackupFormat_NotificationSchema_SecretKeys = Set<string>;
export type Web_BackupFormat_NotificationSchema_Value = string;

/**
 * Backup Format.
 *
 * @since 1.2.1
 */
export type Web_BackupFormat_ParseBackupDocument_Value = unknown;
export type Web_BackupFormat_ParseBackupDocument_Returns = Web_Backup_Document;

/**
 * Backup Format - Describe Backup Volume Selections.
 *
 * @since 1.3.0
 */
export type Web_BackupFormat_DescribeBackupVolumeSelections_Selections = Record<string, string[]>;

export type Web_BackupFormat_DescribeBackupVolumeSelections_Returns = string;

export type Web_BackupFormat_DescribeBackupVolumeSelections_Names = string[];

/**
 * Backup Format - Format Limit.
 *
 * @since 1.3.0
 */
export type Web_BackupFormat_FormatLimit_Limit = number | bigint;

export type Web_BackupFormat_FormatLimit_Path = string;

export type Web_BackupFormat_FormatLimit_Returns = string;

export type Web_BackupFormat_FormatLimit_Units = string[];

export type Web_BackupFormat_FormatLimit_Value = number;

export type Web_BackupFormat_FormatLimit_UnitIndex = number;

/**
 * Backup Format - Issue Problem.
 *
 * @since 1.3.0
 */
export type Web_BackupFormat_IssueProblem_Issue = z.core.$ZodIssue;

export type Web_BackupFormat_IssueProblem_Path = string;

export type Web_BackupFormat_IssueProblem_Returns = string;

export type Web_BackupFormat_IssueProblem_Article = string;

/**
 * Backup Format - Import File Error Message.
 *
 * @since 1.3.0
 */
export type Web_BackupFormat_ImportFileErrorMessage_CaughtError = unknown;

export type Web_BackupFormat_ImportFileErrorMessage_Returns = string;

export type Web_BackupFormat_ImportFileErrorMessage_General = string;

export type Web_BackupFormat_ImportFileErrorMessage_Issue = z.core.$ZodIssue | undefined;

export type Web_BackupFormat_ImportFileErrorMessage_Path = string;

export type Web_BackupFormat_ImportFileErrorMessage_Subject = string;
