import type { z } from 'zod';

/**
 * Limits - Default Volume Backup Max Mib.
 *
 * @since 1.3.0
 */
export type Web_Limits_DefaultVolumeBackupMaxMib = number;

/**
 * Limits - Volume Backup Max Mib Ceiling.
 *
 * @since 1.3.0
 */
export type Web_Limits_VolumeBackupMaxMibCeiling = number;

/**
 * Limits - Volume Backup Max Mib Schema.
 *
 * @since 1.3.0
 */
export type Web_Limits_VolumeBackupMaxMibSchema = z.ZodDefault<z.ZodNumber>;
