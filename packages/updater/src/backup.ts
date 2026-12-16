import { createHash } from 'node:crypto';
import {
  existsSync,
  lstatSync,
  readdirSync,
  rmSync,
  statfsSync,
} from 'node:fs';
import {
  dirname,
  join,
} from 'node:path';

import type {
  Backup_BackupFolderKey_ContainerName,
  Backup_BackupFolderKey_Hash,
  Backup_BackupFolderKey_Returns,
  Backup_BackupFolderKey_SafeName,
  Backup_ChosenBackupPaths_ContainerName,
  Backup_ChosenBackupPaths_Returns,
  Backup_ChosenBackupPaths_Selections,
  Backup_DefaultVolumeBackupMaxMib,
  Backup_DescribeBackupVolumeMounts_Described,
  Backup_DescribeBackupVolumeMounts_LabelPaths,
  Backup_DescribeBackupVolumeMounts_MountedPaths,
  Backup_DescribeBackupVolumeMounts_Options,
  Backup_DescribeBackupVolumeMounts_OtherContainers,
  Backup_DescribeBackupVolumeMounts_Path,
  Backup_DescribeBackupVolumeMounts_Reason,
  Backup_DescribeBackupVolumeMounts_Returns,
  Backup_DescribeBackupVolumeMounts_SettingPaths,
  Backup_DescribeBackupVolumeMounts_SharedWith,
  Backup_DescribeBackupVolumeMounts_Source,
  Backup_DescribeBackupVolumeMounts_UnmountedLabelPaths,
  Backup_DescribeBackupVolumeMounts_UnmountedPaths,
  Backup_DescribeBackupVolumeMounts_VolumeName,
  Backup_FailedUpdatePrefix,
  Backup_FailedUpdateRetention,
  Backup_FormatByteSize_Bytes,
  Backup_FormatByteSize_Returns,
  Backup_FormatByteSize_UnitIndex,
  Backup_FormatByteSize_Units,
  Backup_FormatByteSize_Value,
  Backup_FreeSpaceMarginMinimumBytes,
  Backup_FreeSpaceMarginRatio,
  Backup_FreeSpaceNeeded_PlannedBytes,
  Backup_FreeSpaceNeeded_Returns,
  Backup_NormalizeMountPath_MountPath,
  Backup_NormalizeMountPath_Normalized,
  Backup_NormalizeMountPath_Returns,
  Backup_NormalizeMountPath_Trimmed,
  Backup_ParseBackupVolumesLabel_Normalized,
  Backup_ParseBackupVolumesLabel_Paths,
  Backup_ParseBackupVolumesLabel_RawValue,
  Backup_ParseBackupVolumesLabel_Returns,
  Backup_ParseBackupVolumesLabel_Seen,
  Backup_PruneFailedUpdateCaptures_ContainerName,
  Backup_PruneFailedUpdateCaptures_Directory,
  Backup_PruneFailedUpdateCaptures_Entries,
  Backup_PruneFailedUpdateCaptures_ErrorMessage,
  Backup_PruneFailedUpdateCaptures_FolderNames,
  Backup_PruneFailedUpdateCaptures_FolderPath,
  Backup_PruneFailedUpdateCaptures_FolderPrefix,
  Backup_PruneFailedUpdateCaptures_Keep,
  Backup_PruneFailedUpdateCaptures_LogWarn,
  Backup_PruneFailedUpdateCaptures_Removed,
  Backup_PruneFailedUpdateCaptures_Returns,
  Backup_PruneFailedUpdateCaptures_Timestamp,
  Backup_ReadFreeDiskBytes_Existing,
  Backup_ReadFreeDiskBytes_Path,
  Backup_ReadFreeDiskBytes_Returns,
  Backup_ReadFreeDiskBytes_Stats,
  Backup_RemoveOrphanedVolumeBackups_AgeMilliseconds,
  Backup_RemoveOrphanedVolumeBackups_Dependencies,
  Backup_RemoveOrphanedVolumeBackups_Directory,
  Backup_RemoveOrphanedVolumeBackups_Entries,
  Backup_RemoveOrphanedVolumeBackups_ErrorMessage,
  Backup_RemoveOrphanedVolumeBackups_FolderPath,
  Backup_RemoveOrphanedVolumeBackups_MinimumAgeMilliseconds,
  Backup_RemoveOrphanedVolumeBackups_NowMilliseconds,
  Backup_RemoveOrphanedVolumeBackups_Options,
  Backup_RemoveOrphanedVolumeBackups_Removed,
  Backup_RemoveOrphanedVolumeBackups_Returns,
  Backup_ValidateBackupVolumes_ContainerName,
  Backup_ValidateBackupVolumes_Entries,
  Backup_ValidateBackupVolumes_EntryValue,
  Backup_ValidateBackupVolumes_Mount,
  Backup_ValidateBackupVolumes_MountKind,
  Backup_ValidateBackupVolumes_MountMap,
  Backup_ValidateBackupVolumes_Mounts,
  Backup_ValidateBackupVolumes_NestedMount,
  Backup_ValidateBackupVolumes_Normalized,
  Backup_ValidateBackupVolumes_Paths,
  Backup_ValidateBackupVolumes_RawValue,
  Backup_ValidateBackupVolumes_Returns,
  Backup_ValidateBackupVolumes_Seen,
  Backup_ValidateBackupVolumes_Segments,
  Backup_ValidateBackupVolumes_SettingPaths,
  Backup_ValidateBackupVolumes_Source,
  Backup_ValidateBackupVolumes_Trimmed,
  Backup_VolumeBackupMaxMibCeiling,
  Backup_VolumeBackupOrphanGraceSeconds,
  Backup_VolumeBackupPreservedMarker,
  Backup_VolumeBackupStagingPrefix,
} from './types/backup.d.ts';

/**
 * Backup - Volumes Label.
 *
 * Container label naming comma-separated Docker volume destinations to
 * snapshot while stopped before recreation and restore if rollback runs.
 * Host folders (bind mounts) are never backed up.
 *
 * @since 1.3.0
 */
export const BACKUP_VOLUMES_LABEL = 'io.cbnventures.outpost.backup-volumes';

/**
 * Backup - Volumes Setting.
 *
 * Name of the per-container Backup volumes setting on the Containers page,
 * used in errors about a path chosen there instead of in the label.
 *
 * @since 1.3.0
 */
export const BACKUP_VOLUMES_SETTING = 'Backup volumes setting';

/**
 * Backup - Restore Helper Label.
 *
 * Label on the short-lived helper container that empties a Docker volume
 * before an exact restore. Its value is the container being rolled back.
 *
 * @since 1.3.0
 */
export const RESTORE_HELPER_LABEL = 'io.cbnventures.outpost.restore-helper';

/**
 * Backup - Default Volume Backup Max Mib.
 *
 * Default cap in mebibytes for the copies of the chosen Docker volumes made
 * for one container update. Prevents runaway disk use in Outpost's data folder.
 *
 * @since 1.3.0
 */
export const DEFAULT_VOLUME_BACKUP_MAX_MIB: Backup_DefaultVolumeBackupMaxMib = 512;

/**
 * Backup - Volume Backup Max Mib Ceiling.
 *
 * Largest volume backup limit the Settings page accepts, 1 TiB in
 * mebibytes, so a typo cannot let snapshots fill the data folder.
 *
 * @since 1.3.0
 */
export const VOLUME_BACKUP_MAX_MIB_CEILING: Backup_VolumeBackupMaxMibCeiling = 1048576;

/**
 * Backup - Volume Backup Staging Prefix.
 *
 * Folder-name prefix for the staging folders of volume snapshots taken during
 * an update. The startup sweep only touches folders with this prefix.
 *
 * @since 1.3.0
 */
export const VOLUME_BACKUP_STAGING_PREFIX: Backup_VolumeBackupStagingPrefix = 'outpost-volbackup-';

/**
 * Backup - Volume Backup Preserved Marker.
 *
 * File Outpost writes into a staging folder it keeps for manual recovery
 * after a rollback that did not finish. The startup sweep never removes
 * such folders.
 *
 * @since 1.3.0
 */
export const VOLUME_BACKUP_PRESERVED_MARKER: Backup_VolumeBackupPreservedMarker = 'PRESERVED.txt';

/**
 * Backup - Volume Backup Orphan Grace Seconds.
 *
 * Extra time added to the longest stop, health, and settle wait before a
 * staging folder counts as left behind. Covers snapshot restore time and
 * a self-update helper that is still finishing while the new Outpost starts.
 *
 * @since 1.3.0
 */
export const VOLUME_BACKUP_ORPHAN_GRACE_SECONDS: Backup_VolumeBackupOrphanGraceSeconds = 3600;

/**
 * Backup - Failed Update Prefix.
 *
 * Folder-name prefix for the copies Outpost keeps of a failed update's
 * volume data. The startup sweep never touches these folders.
 *
 * @since 1.3.0
 */
export const FAILED_UPDATE_PREFIX: Backup_FailedUpdatePrefix = 'outpost-failedupdate-';

/**
 * Backup - Failed Update Retention.
 *
 * Number of failed-update folders kept per container. Older ones are
 * deleted when a new one is saved.
 *
 * @since 1.3.0
 */
export const FAILED_UPDATE_RETENTION: Backup_FailedUpdateRetention = 3;

/**
 * Backup - Free Space Margin Minimum Bytes.
 *
 * Smallest amount of free space Outpost leaves on the disk on top of a
 * planned copy, so a backup never fills the disk to the last byte.
 *
 * @since 1.3.0
 */
const freeSpaceMarginMinimumBytes: Backup_FreeSpaceMarginMinimumBytes = 1024 * 1024 * 1024;

/**
 * Backup - Free Space Margin Ratio.
 *
 * Share of the planned copy added as a margin when that is larger than
 * the minimum margin.
 *
 * @since 1.3.0
 */
const freeSpaceMarginRatio: Backup_FreeSpaceMarginRatio = 0.1;

/**
 * Backup - Folder Key.
 *
 * Names a container in folder names: its name with other characters than
 * letters, digits, "-", and "_" made "_", plus 8 hex characters of its SHA-256,
 * so "app.v2" and "app_v2" never share folders or retention.
 *
 * @param {Backup_BackupFolderKey_ContainerName} containerName - Container name.
 *
 * @returns {Backup_BackupFolderKey_Returns}
 *
 * @since 1.3.0
 */
export function backupFolderKey(containerName: Backup_BackupFolderKey_ContainerName): Backup_BackupFolderKey_Returns {
  const safeName: Backup_BackupFolderKey_SafeName = Array.from(containerName).map((character) => (
    (
      (
        character >= '0'
        && character <= '9'
      )
      || (
        character >= 'A'
        && character <= 'Z'
      )
      || (
        character >= 'a'
        && character <= 'z'
      )
      || character === '-'
      || character === '_'
    ) ? character : '_'
  )).join('');
  const hash: Backup_BackupFolderKey_Hash = createHash('sha256').update(containerName).digest('hex').slice(0, 8);

  return `${safeName}-${hash}`;
}

/**
 * Backup - Free Space Needed.
 *
 * Free space a copy of up to the planned size needs: the planned size plus
 * 10% of it or 1 GiB, whichever is larger.
 *
 * @param {Backup_FreeSpaceNeeded_PlannedBytes} plannedBytes - Planned bytes.
 *
 * @returns {Backup_FreeSpaceNeeded_Returns}
 *
 * @since 1.3.0
 */
export function freeSpaceNeeded(plannedBytes: Backup_FreeSpaceNeeded_PlannedBytes): Backup_FreeSpaceNeeded_Returns {
  return plannedBytes + Math.max(Math.ceil(plannedBytes * freeSpaceMarginRatio), freeSpaceMarginMinimumBytes);
}

/**
 * Backup - Format Byte Size.
 *
 * Writes a byte count for people: whole bytes below 1 KiB, otherwise one
 * decimal in the largest unit up to TiB.
 *
 * @param {Backup_FormatByteSize_Bytes} bytes - Bytes.
 *
 * @returns {Backup_FormatByteSize_Returns}
 *
 * @since 1.3.0
 */
export function formatByteSize(bytes: Backup_FormatByteSize_Bytes): Backup_FormatByteSize_Returns {
  const units: Backup_FormatByteSize_Units = [
    'KiB',
    'MiB',
    'GiB',
    'TiB',
  ];

  if (bytes < 1024) {
    return `${String(bytes)} bytes`;
  }

  let value: Backup_FormatByteSize_Value = bytes / 1024;
  let unitIndex: Backup_FormatByteSize_UnitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(1)} ${units[unitIndex] ?? 'TiB'}`;
}

/**
 * Backup - Read Free Disk Bytes.
 *
 * Returns the bytes Outpost can still write on the disk that holds a path.
 * A folder that does not exist yet is measured at its nearest parent.
 *
 * @param {Backup_ReadFreeDiskBytes_Path} path - Path.
 *
 * @returns {Backup_ReadFreeDiskBytes_Returns}
 *
 * @since 1.3.0
 */
export function readFreeDiskBytes(path: Backup_ReadFreeDiskBytes_Path): Backup_ReadFreeDiskBytes_Returns {
  let existing: Backup_ReadFreeDiskBytes_Existing = path;

  while (existsSync(existing) === false && dirname(existing) !== existing) {
    existing = dirname(existing);
  }

  const stats: Backup_ReadFreeDiskBytes_Stats = statfsSync(existing);

  return stats['bavail'] * stats['bsize'];
}

/**
 * Backup - Normalize Mount Path.
 *
 * Strips trailing slashes from non-root POSIX paths so label entries and
 * Docker mount destinations compare reliably.
 *
 * @param {Backup_NormalizeMountPath_MountPath} mountPath - Mount path.
 *
 * @returns {Backup_NormalizeMountPath_Returns}
 *
 * @since 1.3.0
 */
export function normalizeMountPath(mountPath: Backup_NormalizeMountPath_MountPath): Backup_NormalizeMountPath_Returns {
  const trimmed: Backup_NormalizeMountPath_Trimmed = mountPath.trim();

  if (trimmed === '/' || trimmed === '') {
    return trimmed;
  }

  let normalized: Backup_NormalizeMountPath_Normalized = trimmed;

  while (normalized.length > 1 && normalized.endsWith('/') === true) {
    normalized = normalized.slice(0, -1);
  }

  return normalized;
}

/**
 * Backup - Chosen Backup Paths.
 *
 * Reads the paths saved under Backup volumes for one container. Only the
 * container's own entry counts, so a name like "toString" never matches a
 * built-in object property.
 *
 * @param {Backup_ChosenBackupPaths_Selections}    selections    - Selections.
 * @param {Backup_ChosenBackupPaths_ContainerName} containerName - Container name.
 *
 * @returns {Backup_ChosenBackupPaths_Returns}
 *
 * @since 1.3.0
 */
export function chosenBackupPaths(selections: Backup_ChosenBackupPaths_Selections, containerName: Backup_ChosenBackupPaths_ContainerName): Backup_ChosenBackupPaths_Returns {
  if (selections === undefined || Object.hasOwn(selections, containerName) === false) {
    return [];
  }

  return selections[containerName] ?? [];
}

/**
 * Backup - Parse Backup Volumes Label.
 *
 * Splits a container's backup-volumes label into unique, normalized paths
 * for UI display. Invalid or empty entries are ignored here and caught
 * strictly by validateBackupVolumes before any container is stopped.
 *
 * @param {Backup_ParseBackupVolumesLabel_RawValue} rawValue - Raw value.
 *
 * @returns {Backup_ParseBackupVolumesLabel_Returns}
 *
 * @since 1.3.0
 */
export function parseBackupVolumesLabel(rawValue: Backup_ParseBackupVolumesLabel_RawValue): Backup_ParseBackupVolumesLabel_Returns {
  if (rawValue === undefined || rawValue.trim() === '') {
    return [];
  }

  const paths: Backup_ParseBackupVolumesLabel_Paths = [];
  const seen: Backup_ParseBackupVolumesLabel_Seen = new Set();

  for (const entry of rawValue.split(',')) {
    const normalized: Backup_ParseBackupVolumesLabel_Normalized = normalizeMountPath(entry);

    if (normalized === '' || seen.has(normalized) === true) {
      continue;
    }

    seen.add(normalized);

    paths.push(normalized);
  }

  return paths;
}

/**
 * Backup - Validate Backup Volumes.
 *
 * Validates the label paths and the paths chosen on the dashboard against the
 * container's mounts. Accepts only writable Docker volumes, named or anonymous,
 * with nothing mounted inside; errors name where the refused path came from.
 *
 * @param {Backup_ValidateBackupVolumes_RawValue}      rawValue       - Raw value.
 * @param {Backup_ValidateBackupVolumes_Mounts}        mounts         - Mounts.
 * @param {Backup_ValidateBackupVolumes_ContainerName} containerName  - Container name.
 * @param {Backup_ValidateBackupVolumes_SettingPaths}  [settingPaths] - Setting paths.
 *
 * @returns {Backup_ValidateBackupVolumes_Returns}
 *
 * @since 1.3.0
 */
export function validateBackupVolumes(rawValue: Backup_ValidateBackupVolumes_RawValue, mounts: Backup_ValidateBackupVolumes_Mounts, containerName: Backup_ValidateBackupVolumes_ContainerName, settingPaths: Backup_ValidateBackupVolumes_SettingPaths = []): Backup_ValidateBackupVolumes_Returns {
  const entries: Backup_ValidateBackupVolumes_Entries = [
    ...((rawValue === undefined || rawValue.trim() === '') ? [] : rawValue.split(',').map((entry) => ({
      entry,
      source: BACKUP_VOLUMES_LABEL,
    }))),
    ...settingPaths.map((entry) => ({
      entry,
      source: BACKUP_VOLUMES_SETTING,
    })),
  ];
  const paths: Backup_ValidateBackupVolumes_Paths = [];
  const seen: Backup_ValidateBackupVolumes_Seen = new Set();
  const mountMap: Backup_ValidateBackupVolumes_MountMap = new Map();

  for (const mount of mounts) {
    mountMap.set(normalizeMountPath(mount['Destination']), mount);
  }

  for (const item of entries) {
    const entry: Backup_ValidateBackupVolumes_EntryValue = item['entry'];
    const source: Backup_ValidateBackupVolumes_Source = item['source'];
    const trimmed: Backup_ValidateBackupVolumes_Trimmed = entry.trim();

    if (trimmed === '') {
      return {
        paths: [],
        error: `Invalid ${source} on ${containerName}: contains an empty path entry`,
      };
    }

    if (trimmed.includes('\0') === true || trimmed.startsWith('/') === false) {
      return {
        paths: [],
        error: `Invalid ${source} path "${trimmed}" on ${containerName}: must be an absolute POSIX path`,
      };
    }

    const segments: Backup_ValidateBackupVolumes_Segments = trimmed.split('/');

    if (segments.includes('..') === true || segments.includes('.') === true) {
      return {
        paths: [],
        error: `Invalid ${source} path "${trimmed}" on ${containerName}: path traversal segments are not allowed`,
      };
    }

    const normalized: Backup_ValidateBackupVolumes_Normalized = normalizeMountPath(trimmed);

    if (normalized === '/' || normalized === '') {
      return {
        paths: [],
        error: `Invalid ${source} path "${trimmed}" on ${containerName}: cannot be the container root`,
      };
    }

    const mount: Backup_ValidateBackupVolumes_Mount = mountMap.get(normalized);

    // A container recreated without a volume leaves its dashboard choice behind; say where to clear it.
    if (mount === undefined && source === BACKUP_VOLUMES_SETTING) {
      return {
        paths: [],
        error: `Backup volume ${normalized} was chosen on the Containers page but is no longer mounted on ${containerName}. Clear it under Backup volumes on the Containers page`,
      };
    }

    if (mount === undefined) {
      return {
        paths: [],
        error: `Invalid ${source} path "${normalized}" on ${containerName}: path is not mounted on this container`,
      };
    }

    // Only Docker volumes are backed up. Host folders such as media libraries are never copied.
    if (mount['Type'] !== 'volume') {
      const mountKind: Backup_ValidateBackupVolumes_MountKind = (mount['Type'] === 'bind') ? 'a bind mount (a host folder)' : `a ${mount['Type']} mount`;

      return {
        paths: [],
        error: `Invalid ${source} path "${normalized}" on ${containerName}: it is ${mountKind}, and only Docker volumes can be backed up. Host folders are never backed up`,
      };
    }

    if (mount['Name'] === undefined || mount['Name'] === '') {
      return {
        paths: [],
        error: `Invalid ${source} path "${normalized}" on ${containerName}: Docker did not report the volume's name, so Outpost cannot restore it`,
      };
    }

    if (mount['RW'] === false) {
      return {
        paths: [],
        error: `Invalid ${source} path "${normalized}" on ${containerName}: mount is read-only`,
      };
    }

    // A snapshot of the volume would also copy whatever is mounted inside it, such as a host media folder.
    const nestedMount: Backup_ValidateBackupVolumes_NestedMount = mounts.find((candidate) => normalizeMountPath(candidate['Destination']).startsWith(`${normalized}/`) === true);

    if (nestedMount !== undefined) {
      return {
        paths: [],
        error: `Invalid ${source} path "${normalized}" on ${containerName}: another mount (${nestedMount['Type']} at ${normalizeMountPath(nestedMount['Destination'])}) sits inside this volume. Snapshots would copy it too, so Outpost does not back up a volume with anything mounted inside it`,
      };
    }

    if (seen.has(normalized) === false) {
      seen.add(normalized);

      paths.push(normalized);
    }
  }

  return {
    paths,
    error: undefined,
  };
}

/**
 * Backup - Describe Backup Volume Mounts.
 *
 * Lists a container's mounts for the Backup volumes setting with the rules of
 * validateBackupVolumes: whether each can be backed up, why not, and who chose
 * it, plus chosen and label paths the container doesn't mount.
 *
 * @param {Backup_DescribeBackupVolumeMounts_Options} options - Options.
 *
 * @returns {Backup_DescribeBackupVolumeMounts_Returns}
 *
 * @since 1.3.0
 */
export function describeBackupVolumeMounts(options: Backup_DescribeBackupVolumeMounts_Options): Backup_DescribeBackupVolumeMounts_Returns {
  const labelPaths: Backup_DescribeBackupVolumeMounts_LabelPaths = parseBackupVolumesLabel(options['labelValue']);
  const settingPaths: Backup_DescribeBackupVolumeMounts_SettingPaths = options['settingPaths'].map((settingPath) => normalizeMountPath(settingPath));
  const otherContainers: Backup_DescribeBackupVolumeMounts_OtherContainers = options['allContainers'].filter((other) => other['Id'] !== options['containerId']);

  const described: Backup_DescribeBackupVolumeMounts_Described = options['mounts'].map((mount) => {
    const path: Backup_DescribeBackupVolumeMounts_Path = normalizeMountPath(mount['Destination']);
    const volumeName: Backup_DescribeBackupVolumeMounts_VolumeName = (
      mount['Type'] === 'volume'
      && mount['Name'] !== undefined
      && mount['Name'] !== ''
    ) ? mount['Name'] : undefined;
    const sharedWith: Backup_DescribeBackupVolumeMounts_SharedWith = (volumeName === undefined) ? [] : otherContainers.filter((other) => (other['Mounts'] ?? []).some((otherMount) => otherMount['Type'] === 'volume' && otherMount['Name'] === volumeName)).map((other) => (other['Names'][0] ?? other['Id']).replace('/', '')).sort();
    let reason: Backup_DescribeBackupVolumeMounts_Reason = undefined;
    let source: Backup_DescribeBackupVolumeMounts_Source = undefined;

    if (mount['Type'] === 'bind') {
      reason = 'Host folder, never backed up';
    } else if (mount['Type'] === 'tmpfs') {
      reason = 'Temporary (tmpfs) mount, not a Docker volume';
    } else if (mount['Type'] === 'npipe') {
      reason = 'Named pipe (npipe) mount, not a Docker volume';
    } else if (mount['Type'] !== 'volume') {
      reason = `${mount['Type'].charAt(0).toUpperCase()}${mount['Type'].slice(1)} mount, not a Docker volume`;
    } else if (volumeName === undefined) {
      reason = 'Docker didn\'t report this volume\'s name';
    } else if (mount['RW'] === false) {
      reason = 'Read-only';
    } else if (options['mounts'].some((candidate) => normalizeMountPath(candidate['Destination']).startsWith(`${path}/`) === true) === true) {
      reason = 'Another mount sits inside it';
    } else if (options['outpostDataVolumes'].includes(volumeName) === true) {
      reason = 'Holds Outpost\'s own data';
    } else if (sharedWith.length > 0) {
      reason = `Also used by ${sharedWith.join(', ')}`;
    }

    if (labelPaths.includes(path) === true) {
      source = 'label';
    } else if (settingPaths.includes(path) === true) {
      source = 'setting';
    }

    return {
      path,
      volumeName,
      eligible: reason === undefined,
      reason,
      source,
      selected: source !== undefined,
    };
  });
  const mountedPaths: Backup_DescribeBackupVolumeMounts_MountedPaths = described.map((mount) => mount['path']);
  const unmountedLabelPaths: Backup_DescribeBackupVolumeMounts_UnmountedLabelPaths = labelPaths.filter((labelPath) => mountedPaths.includes(labelPath) === false);
  const unmountedPaths: Backup_DescribeBackupVolumeMounts_UnmountedPaths = [...new Set(settingPaths)].filter((settingPath) => mountedPaths.includes(settingPath) === false && labelPaths.includes(settingPath) === false);

  // The updater refuses a label path the container doesn't mount, so it is listed as a chosen path that can't be backed up.
  for (const unmountedLabelPath of unmountedLabelPaths) {
    described.push({
      path: unmountedLabelPath,
      volumeName: undefined,
      eligible: false,
      reason: 'Not mounted',
      source: 'label',
      selected: true,
    });
  }

  // A saved path whose mount is gone stays listed, still chosen, so it can be cleared.
  for (const unmountedPath of unmountedPaths) {
    described.push({
      path: unmountedPath,
      volumeName: undefined,
      eligible: false,
      reason: 'No longer mounted',
      source: 'setting',
      selected: true,
    });
  }

  return described.sort((a, b) => a['path'].localeCompare(b['path']));
}

/**
 * Backup - Prune Failed Update Captures.
 *
 * Keeps the newest failed-update folders of one container and deletes the
 * rest. Folders of other containers and anything not named like a
 * failed-update folder are left alone. Never throws.
 *
 * @param {Backup_PruneFailedUpdateCaptures_Directory}     directory     - Directory.
 * @param {Backup_PruneFailedUpdateCaptures_ContainerName} containerName - Container name.
 * @param {Backup_PruneFailedUpdateCaptures_Keep}          keep          - Keep.
 * @param {Backup_PruneFailedUpdateCaptures_LogWarn}       logWarn       - Log warn.
 *
 * @returns {Backup_PruneFailedUpdateCaptures_Returns}
 *
 * @since 1.3.0
 */
export function pruneFailedUpdateCaptures(directory: Backup_PruneFailedUpdateCaptures_Directory, containerName: Backup_PruneFailedUpdateCaptures_ContainerName, keep: Backup_PruneFailedUpdateCaptures_Keep, logWarn: Backup_PruneFailedUpdateCaptures_LogWarn): Backup_PruneFailedUpdateCaptures_Returns {
  const removed: Backup_PruneFailedUpdateCaptures_Removed = [];
  const folderPrefix: Backup_PruneFailedUpdateCaptures_FolderPrefix = `${FAILED_UPDATE_PREFIX}${backupFolderKey(containerName)}-`;
  let entries: Backup_PruneFailedUpdateCaptures_Entries = [];

  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch (error) {
    const errorMessage: Backup_PruneFailedUpdateCaptures_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    logWarn(`Could not check ${directory} for old failed-update folders: ${errorMessage}`);

    return removed;
  }

  const folderNames: Backup_PruneFailedUpdateCaptures_FolderNames = entries.filter((entry) => {
    if (entry.isDirectory() === false || entry['name'].startsWith(folderPrefix) === false) {
      return false;
    }

    const timestamp: Backup_PruneFailedUpdateCaptures_Timestamp = entry['name'].slice(folderPrefix.length);

    return (
      timestamp.length === 16
      && timestamp.charAt(8) === 'T'
      && timestamp.charAt(15) === 'Z'
      && [
        ...timestamp.slice(0, 8),
        ...timestamp.slice(9, 15),
      ].every((character) => character >= '0' && character <= '9')
    );
  }).map((entry) => entry['name']).sort();

  for (const folderName of folderNames.slice(0, Math.max(folderNames.length - keep, 0))) {
    const folderPath: Backup_PruneFailedUpdateCaptures_FolderPath = join(directory, folderName);

    try {
      rmSync(folderPath, {
        recursive: true,
        force: true,
      });
    } catch (error) {
      const errorMessage: Backup_PruneFailedUpdateCaptures_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      logWarn(`Could not remove old failed-update folder ${folderPath}: ${errorMessage}`);

      continue;
    }

    removed.push(folderPath);
  }

  return removed;
}

/**
 * Backup - Remove Orphaned Volume Backups.
 *
 * Deletes old staging folders an interrupted update left behind. Skips
 * folders kept for recovery and folders newer than the longest update,
 * which a self-update helper may still be using. Never throws.
 *
 * @param {Backup_RemoveOrphanedVolumeBackups_Options}      options      - Options.
 * @param {Backup_RemoveOrphanedVolumeBackups_Dependencies} dependencies - Dependencies.
 *
 * @returns {Backup_RemoveOrphanedVolumeBackups_Returns}
 *
 * @since 1.3.0
 */
export function removeOrphanedVolumeBackups(options: Backup_RemoveOrphanedVolumeBackups_Options, dependencies: Backup_RemoveOrphanedVolumeBackups_Dependencies): Backup_RemoveOrphanedVolumeBackups_Returns {
  const directory: Backup_RemoveOrphanedVolumeBackups_Directory = options['volumeBackupDirectory'];
  const removed: Backup_RemoveOrphanedVolumeBackups_Removed = [];

  if (directory === undefined || existsSync(directory) === false) {
    return removed;
  }

  const minimumAgeMilliseconds: Backup_RemoveOrphanedVolumeBackups_MinimumAgeMilliseconds = (options['stopTimeoutSeconds'] + options['healthTimeoutSeconds'] + options['settleSeconds'] + VOLUME_BACKUP_ORPHAN_GRACE_SECONDS) * 1000;
  const nowMilliseconds: Backup_RemoveOrphanedVolumeBackups_NowMilliseconds = dependencies.now().getTime();
  let entries: Backup_RemoveOrphanedVolumeBackups_Entries = [];

  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch (error) {
    const errorMessage: Backup_RemoveOrphanedVolumeBackups_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    dependencies.logWarn(`Could not check ${directory} for leftover volume backup staging folders: ${errorMessage}`);

    return removed;
  }

  for (const entry of entries) {
    if (entry.isDirectory() === false || entry['name'].startsWith(VOLUME_BACKUP_STAGING_PREFIX) === false) {
      continue;
    }

    const folderPath: Backup_RemoveOrphanedVolumeBackups_FolderPath = join(directory, entry['name']);

    if (existsSync(join(folderPath, VOLUME_BACKUP_PRESERVED_MARKER)) === true) {
      continue;
    }

    try {
      const ageMilliseconds: Backup_RemoveOrphanedVolumeBackups_AgeMilliseconds = nowMilliseconds - lstatSync(folderPath)['mtimeMs'];

      if (ageMilliseconds < minimumAgeMilliseconds) {
        continue;
      }

      rmSync(folderPath, {
        recursive: true,
        force: true,
      });
    } catch (error) {
      const errorMessage: Backup_RemoveOrphanedVolumeBackups_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      dependencies.logWarn(`Could not remove leftover volume backup staging folder ${folderPath}: ${errorMessage}`);

      continue;
    }

    removed.push(folderPath);

    dependencies.logInfo(`Removed leftover volume backup staging folder ${folderPath} from an interrupted update`);
  }

  return removed;
}
