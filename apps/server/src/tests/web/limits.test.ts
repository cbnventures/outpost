import {
  DEFAULT_VOLUME_BACKUP_MAX_MIB as UPDATER_DEFAULT_VOLUME_BACKUP_MAX_MIB,
  VOLUME_BACKUP_MAX_MIB_CEILING as UPDATER_VOLUME_BACKUP_MAX_MIB_CEILING,
} from 'outpost-package-updater';
import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  DEFAULT_VOLUME_BACKUP_MAX_MIB,
  VOLUME_BACKUP_MAX_MIB_CEILING,
  volumeBackupMaxMibSchema,
} from '@/web/limits.ts';

/**
 * Limits - Volume Backup Max Mib Schema.
 *
 * Checks the one volume backup limit rule that the settings response and
 * the export file both use, so the two can't drift apart.
 *
 * @since 1.3.0
 */
describe('volumeBackupMaxMibSchema', () => {
  it('accepts whole mebibytes up to 1 TiB and defaults to 512', () => {
    expect(DEFAULT_VOLUME_BACKUP_MAX_MIB).toBe(UPDATER_DEFAULT_VOLUME_BACKUP_MAX_MIB);

    expect(VOLUME_BACKUP_MAX_MIB_CEILING).toBe(UPDATER_VOLUME_BACKUP_MAX_MIB_CEILING);

    expect(volumeBackupMaxMibSchema.parse(undefined)).toBe(512);

    expect(volumeBackupMaxMibSchema.parse(1048576)).toBe(1048576);

    for (const refused of [
      0,
      -1,
      1.5,
      1048577,
    ]) {
      expect(volumeBackupMaxMibSchema.safeParse(refused)['success']).toBe(false);
    }

    return;
  });

  return;
});
