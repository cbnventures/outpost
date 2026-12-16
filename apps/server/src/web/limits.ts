import { z } from 'zod';

import type {
  Web_Limits_DefaultVolumeBackupMaxMib,
  Web_Limits_VolumeBackupMaxMibCeiling,
  Web_Limits_VolumeBackupMaxMibSchema,
} from '@/types/web/limits.d.ts';

/**
 * Limits - Default Volume Backup Max Mib.
 *
 * The volume backup limit used when none is saved. The browser bundle can't
 * import the updater package, so keep this in step with its default.
 *
 * @since 1.3.0
 */
export const DEFAULT_VOLUME_BACKUP_MAX_MIB: Web_Limits_DefaultVolumeBackupMaxMib = 512;

/**
 * Limits - Volume Backup Max Mib Ceiling.
 *
 * The largest volume backup limit, 1 TiB in mebibytes. Keep it in step with
 * VOLUME_BACKUP_MAX_MIB_CEILING in the updater package.
 *
 * @since 1.3.0
 */
export const VOLUME_BACKUP_MAX_MIB_CEILING: Web_Limits_VolumeBackupMaxMibCeiling = 1048576;

/**
 * Limits - Volume Backup Max Mib Schema.
 *
 * Validates the volume backup limit in the settings response and in export
 * files with one rule: whole mebibytes, at least 1, at most the ceiling.
 *
 * @since 1.3.0
 */
export const volumeBackupMaxMibSchema: Web_Limits_VolumeBackupMaxMibSchema = z.number().int().positive().max(VOLUME_BACKUP_MAX_MIB_CEILING).default(DEFAULT_VOLUME_BACKUP_MAX_MIB);
