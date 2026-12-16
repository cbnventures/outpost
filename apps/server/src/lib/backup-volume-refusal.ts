import type {
  Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount,
  Lib_BackupVolumeRefusal_BackupVolumeRefusal_Name,
  Lib_BackupVolumeRefusal_BackupVolumeRefusal_Path,
  Lib_BackupVolumeRefusal_BackupVolumeRefusal_Reason,
  Lib_BackupVolumeRefusal_BackupVolumeRefusal_ReasonText,
  Lib_BackupVolumeRefusal_BackupVolumeRefusal_Returns,
} from '../types/lib/backup-volume-refusal.d.ts';

/**
 * Lib - Backup Volume Refusal - Backup Volume Refusal.
 *
 * Words why a path can't be saved under Backup volumes, or returns undefined
 * when it can. The dashboard route and the mock dashboard API both use it.
 *
 * @param {Lib_BackupVolumeRefusal_BackupVolumeRefusal_Name}  name  - Name.
 * @param {Lib_BackupVolumeRefusal_BackupVolumeRefusal_Path}  path  - Path.
 * @param {Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount} mount - Mount.
 *
 * @returns {Lib_BackupVolumeRefusal_BackupVolumeRefusal_Returns}
 *
 * @since 1.3.0
 */
export const backupVolumeRefusal = (name: Lib_BackupVolumeRefusal_BackupVolumeRefusal_Name, path: Lib_BackupVolumeRefusal_BackupVolumeRefusal_Path, mount: Lib_BackupVolumeRefusal_BackupVolumeRefusal_Mount): Lib_BackupVolumeRefusal_BackupVolumeRefusal_Returns => {
  if (mount === undefined) {
    return `${path} isn't mounted on ${name}.`;
  }

  if (mount['eligible'] === true) {
    return undefined;
  }

  const reason: Lib_BackupVolumeRefusal_BackupVolumeRefusal_Reason = mount['reason'] ?? 'Outpost can\'t back it up';

  // The reason reads as the middle of a sentence; only names such as Docker and Outpost keep their capital letter.
  const reasonText: Lib_BackupVolumeRefusal_BackupVolumeRefusal_ReasonText = (reason.startsWith('Docker ') === true || reason.startsWith('Outpost ') === true) ? reason : `${reason.charAt(0).toLowerCase()}${reason.slice(1)}`;

  return `${path} can't be backed up: ${reasonText}.`;
};
