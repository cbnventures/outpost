import {
  mkdirSync,
  mkdtempSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import {
  dirname,
  join,
  posix,
} from 'node:path';

import {
  BACKUP_VOLUMES_LABEL,
  BACKUP_VOLUMES_SETTING,
  backupFolderKey,
  chosenBackupPaths,
  DEFAULT_VOLUME_BACKUP_MAX_MIB,
  FAILED_UPDATE_PREFIX,
  FAILED_UPDATE_RETENTION,
  formatByteSize,
  freeSpaceNeeded,
  normalizeMountPath,
  parseBackupVolumesLabel,
  pruneFailedUpdateCaptures,
  readFreeDiskBytes,
  RESTORE_HELPER_LABEL,
  validateBackupVolumes,
  VOLUME_BACKUP_PRESERVED_MARKER,
  VOLUME_BACKUP_STAGING_PREFIX,
} from './backup.js';
import { buildCreatePlan } from './plan.js';
import { ENABLE_LABEL } from './select.js';

import type {
  Recreate_CaptureFailedUpdate_ArchiveBytes,
  Recreate_CaptureFailedUpdate_ArchiveIndex,
  Recreate_CaptureFailedUpdate_BaseDirectory,
  Recreate_CaptureFailedUpdate_Capture,
  Recreate_CaptureFailedUpdate_CapturedAt,
  Recreate_CaptureFailedUpdate_Dependencies,
  Recreate_CaptureFailedUpdate_Directory,
  Recreate_CaptureFailedUpdate_Engine,
  Recreate_CaptureFailedUpdate_EnoughSpace,
  Recreate_CaptureFailedUpdate_ErrorMessage,
  Recreate_CaptureFailedUpdate_Facts,
  Recreate_CaptureFailedUpdate_FileName,
  Recreate_CaptureFailedUpdate_FreeBytes,
  Recreate_CaptureFailedUpdate_Id,
  Recreate_CaptureFailedUpdate_LogBudget,
  Recreate_CaptureFailedUpdate_LogBytesNote,
  Recreate_CaptureFailedUpdate_LogResult,
  Recreate_CaptureFailedUpdate_MaxBytes,
  Recreate_CaptureFailedUpdate_MountPaths,
  Recreate_CaptureFailedUpdate_NeededBytes,
  Recreate_CaptureFailedUpdate_Options,
  Recreate_CaptureFailedUpdate_RecordEvent,
  Recreate_CaptureFailedUpdate_Returns,
  Recreate_CaptureFailedUpdate_ShortenedNote,
  Recreate_CaptureFailedUpdate_Timestamp,
  Recreate_CaptureFailedUpdate_TotalBytes,
  Recreate_EmptyVolume_ContainerName,
  Recreate_EmptyVolume_Dependencies,
  Recreate_EmptyVolume_Engine,
  Recreate_EmptyVolume_ErrorMessage,
  Recreate_EmptyVolume_ExitCode,
  Recreate_EmptyVolume_HelperId,
  Recreate_EmptyVolume_HelperIds,
  Recreate_EmptyVolume_HelperImage,
  Recreate_EmptyVolume_HelperName,
  Recreate_EmptyVolume_Returns,
  Recreate_EmptyVolume_VolumeName,
  Recreate_FindRepoDigest_Engine,
  Recreate_FindRepoDigest_Image,
  Recreate_FindRepoDigest_ImageId,
  Recreate_FindRepoDigest_Returns,
  Recreate_FindVolumeUser_Engine,
  Recreate_FindVolumeUser_ErrorMessage,
  Recreate_FindVolumeUser_ExcludedIds,
  Recreate_FindVolumeUser_Listed,
  Recreate_FindVolumeUser_Returns,
  Recreate_FindVolumeUser_Users,
  Recreate_FindVolumeUser_VolumeName,
  Recreate_FirstHealthAnswerSeconds_Healthcheck,
  Recreate_FirstHealthAnswerSeconds_Interval,
  Recreate_FirstHealthAnswerSeconds_Returns,
  Recreate_FirstHealthAnswerSeconds_StartPeriod,
  Recreate_FormatHealthLogDiagnostic_CappedOutput,
  Recreate_FormatHealthLogDiagnostic_ExitCode,
  Recreate_FormatHealthLogDiagnostic_Health,
  Recreate_FormatHealthLogDiagnostic_LastEntry,
  Recreate_FormatHealthLogDiagnostic_Log,
  Recreate_FormatHealthLogDiagnostic_NormalizedOutput,
  Recreate_FormatHealthLogDiagnostic_RawOutput,
  Recreate_FormatHealthLogDiagnostic_Returns,
  Recreate_MaxHealthLogOutputLength,
  Recreate_PreserveStagingDirectory_Dependencies,
  Recreate_PreserveStagingDirectory_Directory,
  Recreate_PreserveStagingDirectory_ErrorMessage,
  Recreate_PreserveStagingDirectory_Returns,
  Recreate_RecreateContainer_ArchiveFile,
  Recreate_RecreateContainer_BackupBaseDirectory,
  Recreate_RecreateContainer_BackupLabelValue,
  Recreate_RecreateContainer_BackupMount,
  Recreate_RecreateContainer_BackupPaths,
  Recreate_RecreateContainer_BackupValidation,
  Recreate_RecreateContainer_BytesWritten,
  Recreate_RecreateContainer_Capture,
  Recreate_RecreateContainer_CaptureProblem,
  Recreate_RecreateContainer_CaptureTimestamp,
  Recreate_RecreateContainer_Container,
  Recreate_RecreateContainer_CopyNote,
  Recreate_RecreateContainer_Created,
  Recreate_RecreateContainer_Dependencies,
  Recreate_RecreateContainer_Emptied,
  Recreate_RecreateContainer_Engine,
  Recreate_RecreateContainer_ErrorMessage,
  Recreate_RecreateContainer_ExactRestoreImage,
  Recreate_RecreateContainer_FailedAt,
  Recreate_RecreateContainer_FolderKey,
  Recreate_RecreateContainer_FreeBytes,
  Recreate_RecreateContainer_FreeSpaceErrorMessage,
  Recreate_RecreateContainer_HealthNote,
  Recreate_RecreateContainer_HoldingMount,
  Recreate_RecreateContainer_ImageConfig,
  Recreate_RecreateContainer_InitialRestartCount,
  Recreate_RecreateContainer_KeepErrorMessage,
  Recreate_RecreateContainer_KeptAt,
  Recreate_RecreateContainer_KeptDirectory,
  Recreate_RecreateContainer_KeptName,
  Recreate_RecreateContainer_KeptTimestamp,
  Recreate_RecreateContainer_LabelBackupPaths,
  Recreate_RecreateContainer_LastHealthDiagnostic,
  Recreate_RecreateContainer_ListErrorMessage,
  Recreate_RecreateContainer_MaxBytes,
  Recreate_RecreateContainer_MaxMib,
  Recreate_RecreateContainer_MergedPaths,
  Recreate_RecreateContainer_MergedPronoun,
  Recreate_RecreateContainer_MergedSnapshotNote,
  Recreate_RecreateContainer_MergeReason,
  Recreate_RecreateContainer_MergeReasons,
  Recreate_RecreateContainer_MountDestination,
  Recreate_RecreateContainer_NeededBytes,
  Recreate_RecreateContainer_NewId,
  Recreate_RecreateContainer_NewImageId,
  Recreate_RecreateContainer_NoteSuffix,
  Recreate_RecreateContainer_NoteWritten,
  Recreate_RecreateContainer_Options,
  Recreate_RecreateContainer_OtherContainers,
  Recreate_RecreateContainer_OutpostContainer,
  Recreate_RecreateContainer_OutpostDataVolumes,
  Recreate_RecreateContainer_ParentPath,
  Recreate_RecreateContainer_PathSource,
  Recreate_RecreateContainer_Plan,
  Recreate_RecreateContainer_PreviousContainer,
  Recreate_RecreateContainer_PreviousHealth,
  Recreate_RecreateContainer_PreviousLookupErrorMessage,
  Recreate_RecreateContainer_PreviouslyUnhealthy,
  Recreate_RecreateContainer_PreviousName,
  Recreate_RecreateContainer_ReadmeNote,
  Recreate_RecreateContainer_ReadmeOutcome,
  Recreate_RecreateContainer_RecordEvent,
  Recreate_RecreateContainer_Reference,
  Recreate_RecreateContainer_RemainingBytes,
  Recreate_RecreateContainer_Renamed,
  Recreate_RecreateContainer_ReplacementStarted,
  Recreate_RecreateContainer_RestartErrorMessage,
  Recreate_RecreateContainer_RestoreErrorMessage,
  Recreate_RecreateContainer_RestoreHelperIds,
  Recreate_RecreateContainer_RestoreHelperImage,
  Recreate_RecreateContainer_RestoreIndex,
  Recreate_RecreateContainer_RestoreNeeded,
  Recreate_RecreateContainer_RestoreNoun,
  Recreate_RecreateContainer_RestoreSelfId,
  Recreate_RecreateContainer_Returns,
  Recreate_RecreateContainer_Rollback,
  Recreate_RecreateContainer_RollbackErrorMessage,
  Recreate_RecreateContainer_RollbackMessage,
  Recreate_RecreateContainer_RollbackSummary,
  Recreate_RecreateContainer_SelfErrorMessage,
  Recreate_RecreateContainer_SharedWith,
  Recreate_RecreateContainer_SnapshotDirectory,
  Recreate_RecreateContainer_SnapshotErrorMessage,
  Recreate_RecreateContainer_SnapshotIndex,
  Recreate_RecreateContainer_SnapshotNote,
  Recreate_RecreateContainer_SnapshotNoun,
  Recreate_RecreateContainer_Snapshots,
  Recreate_RecreateContainer_StagingDirectory,
  Recreate_RecreateContainer_StagingNote,
  Recreate_RecreateContainer_Timeline,
  Recreate_RecreateContainer_TotalSnapshotBytes,
  Recreate_RecreateContainer_VolumeName,
  Recreate_RecreateContainer_VolumeNames,
  Recreate_RemoveStagingDirectory_Dependencies,
  Recreate_RemoveStagingDirectory_Directory,
  Recreate_RemoveStagingDirectory_ErrorMessage,
  Recreate_RemoveStagingDirectory_Returns,
  Recreate_RestoreHelperTarget,
  Recreate_SanitizeHealthLogOutput_Cleaned,
  Recreate_SanitizeHealthLogOutput_Code,
  Recreate_SanitizeHealthLogOutput_Index,
  Recreate_SanitizeHealthLogOutput_IsControlOrSpace,
  Recreate_SanitizeHealthLogOutput_IsCsi,
  Recreate_SanitizeHealthLogOutput_IsOsc,
  Recreate_SanitizeHealthLogOutput_OscCode,
  Recreate_SanitizeHealthLogOutput_PendingSpace,
  Recreate_SanitizeHealthLogOutput_RawOutput,
  Recreate_SanitizeHealthLogOutput_Returns,
  Recreate_WaitUntilHealthy_Deadline,
  Recreate_WaitUntilHealthy_Dependencies,
  Recreate_WaitUntilHealthy_FirstAnswerSeconds,
  Recreate_WaitUntilHealthy_HealthDiagnostic,
  Recreate_WaitUntilHealthy_HealthStatus,
  Recreate_WaitUntilHealthy_Id,
  Recreate_WaitUntilHealthy_InitialRestartCount,
  Recreate_WaitUntilHealthy_Inspected,
  Recreate_WaitUntilHealthy_OnHealthDiagnostic,
  Recreate_WaitUntilHealthy_OnPoll,
  Recreate_WaitUntilHealthy_Options,
  Recreate_WaitUntilHealthy_Poll,
  Recreate_WaitUntilHealthy_PreviouslyUnhealthy,
  Recreate_WaitUntilHealthy_RestartCount,
  Recreate_WaitUntilHealthy_Returns,
  Recreate_WaitUntilHealthy_SettleDeadline,
  Recreate_WaitUntilHealthy_SlowHealthcheck,
  Recreate_WaitUntilHealthy_TimeoutDiagnostic,
  Recreate_WriteFailedUpdateReadme_Capture,
  Recreate_WriteFailedUpdateReadme_ContentLines,
  Recreate_WriteFailedUpdateReadme_Dependencies,
  Recreate_WriteFailedUpdateReadme_Directory,
  Recreate_WriteFailedUpdateReadme_ErrorMessage,
  Recreate_WriteFailedUpdateReadme_FirstArchive,
  Recreate_WriteFailedUpdateReadme_Lines,
  Recreate_WriteFailedUpdateReadme_Outcome,
  Recreate_WriteFailedUpdateReadme_Returns,
  Recreate_WriteFailedUpdateReadme_TimelineLines,
} from './types/recreate.d.ts';

/**
 * Recreate - Max Health Log Output Length.
 *
 * Upper bound on characters copied from Docker's last healthcheck output.
 * Prevents noisy healthcheck scripts from flooding logs or update reports.
 *
 * @since 1.2.6
 */
const maxHealthLogOutputLength: Recreate_MaxHealthLogOutputLength = 200;

/**
 * Recreate - Restore Helper Target.
 *
 * Where the restore helper mounts the one volume it empties. Nothing else
 * is mounted in the helper.
 *
 * @since 1.3.0
 */
const restoreHelperTarget: Recreate_RestoreHelperTarget = '/outpost-restore-target';

/**
 * Recreate - Container.
 *
 * Swaps a container for one running the new image: stop, rename the old
 * one aside, create and start the replacement, then wait for it to stay
 * up (or become healthy). Any failure rolls back to the old container.
 *
 * @param {Recreate_RecreateContainer_Container}    container    - Container.
 * @param {Recreate_RecreateContainer_ImageConfig}  imageConfig  - Image config.
 * @param {Recreate_RecreateContainer_Reference}    reference    - Reference.
 * @param {Recreate_RecreateContainer_Options}      options      - Options.
 * @param {Recreate_RecreateContainer_Dependencies} dependencies - Dependencies.
 * @param {Recreate_RecreateContainer_Rollback}     [rollback]   - Rollback.
 *
 * @returns {Recreate_RecreateContainer_Returns}
 *
 * @since 0.0.1
 */
export async function recreateContainer(container: Recreate_RecreateContainer_Container, imageConfig: Recreate_RecreateContainer_ImageConfig, reference: Recreate_RecreateContainer_Reference, options: Recreate_RecreateContainer_Options, dependencies: Recreate_RecreateContainer_Dependencies, rollback: Recreate_RecreateContainer_Rollback = true): Recreate_RecreateContainer_Returns {
  const engine: Recreate_RecreateContainer_Engine = dependencies['engine'];
  const plan: Recreate_RecreateContainer_Plan = buildCreatePlan(container, imageConfig, reference);
  const previousName: Recreate_RecreateContainer_PreviousName = `${plan['name']}-outpost-previous`;
  const previousHealth: Recreate_RecreateContainer_PreviousHealth = container['State']['Health'] ?? undefined;
  let previousContainer: Recreate_RecreateContainer_PreviousContainer = undefined;

  // A crash can leave the reserved rollback name behind. Check before stopping anything so the operator can resolve it safely.
  try {
    previousContainer = await engine.inspectContainer(previousName);
  } catch (error) {
    const previousLookupErrorMessage: Recreate_RecreateContainer_PreviousLookupErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    if (previousLookupErrorMessage.startsWith('Docker Engine API returned HTTP 404:') === false) {
      return {
        status: 'failed',
        detail: `Could not check for a leftover container named ${previousName} before updating ${plan['name']}: ${previousLookupErrorMessage}. Outpost did not stop or remove any container`,
      };
    }
  }

  if (previousContainer !== undefined) {
    return {
      status: 'failed',
      detail: `Cannot update ${plan['name']} because the leftover container ${previousName} (${previousContainer['Id']}) already uses Outpost's reserved rollback name. Remove or rename ${previousName}, then retry. Outpost did not stop or remove any container`,
      summary: `Reserved rollback name ${previousName} is already in use; remove or rename it, then retry`,
    };
  }

  const backupLabelValue: Recreate_RecreateContainer_BackupLabelValue = (container['Config']['Labels'] ?? {})[BACKUP_VOLUMES_LABEL];
  const labelBackupPaths: Recreate_RecreateContainer_LabelBackupPaths = parseBackupVolumesLabel(backupLabelValue);
  const backupValidation: Recreate_RecreateContainer_BackupValidation = validateBackupVolumes(backupLabelValue, container['Mounts'] ?? [], plan['name'], chosenBackupPaths(options['backupVolumeSelections'], plan['name']));

  if (backupValidation['error'] !== undefined) {
    return {
      status: 'failed',
      detail: `${backupValidation['error']}. Outpost did not stop or remove any container`,
    };
  }

  const backupPaths: Recreate_RecreateContainer_BackupPaths = backupValidation['paths'];

  if (
    backupPaths.length > 0
    && (
      engine['getContainerArchive'] === undefined
      || engine['putContainerArchive'] === undefined
      || engine['waitContainer'] === undefined
    )
  ) {
    return {
      status: 'failed',
      detail: `Cannot snapshot backup volumes for ${plan['name']} because container archive support is unavailable. Outpost did not stop or remove any container`,
    };
  }

  let restoreHelperImage: Recreate_RecreateContainer_RestoreHelperImage = undefined;
  let restoreSelfId: Recreate_RecreateContainer_RestoreSelfId = undefined;
  const volumeNames: Recreate_RecreateContainer_VolumeNames = new Map();

  if (backupPaths.length > 0) {
    // An exact restore empties each volume with a helper that runs Outpost's own image, so no other image is pulled.
    if (options['selfId'] === undefined) {
      return {
        status: 'failed',
        detail: `Cannot back up volumes for ${plan['name']} because Outpost could not find its own container, which it needs to restore volumes. Outpost did not stop or remove any container`,
      };
    }

    let outpostContainer: Recreate_RecreateContainer_OutpostContainer = undefined;

    try {
      outpostContainer = await engine.inspectContainer(options['selfId']);
    } catch (error) {
      const selfErrorMessage: Recreate_RecreateContainer_SelfErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      return {
        status: 'failed',
        detail: `Cannot back up volumes for ${plan['name']} because Outpost could not inspect its own container: ${selfErrorMessage}. Outpost did not stop or remove any container`,
      };
    }

    restoreHelperImage = outpostContainer['Image'];
    restoreSelfId = outpostContainer['Id'];

    // Snapshots and failed-update copies live in Outpost's data folder, so emptying the volume that holds it would delete them.
    const outpostDataVolumes: Recreate_RecreateContainer_OutpostDataVolumes = new Set();

    for (const directory of [
      options['volumeBackupDirectory'],
      options['failedUpdateDirectory'],
    ]) {
      if (directory === undefined) {
        continue;
      }

      let holdingMount: Recreate_RecreateContainer_HoldingMount = undefined;

      for (const mount of outpostContainer['Mounts'] ?? []) {
        const destination: Recreate_RecreateContainer_MountDestination = normalizeMountPath(mount['Destination']);

        if (
          (
            directory === destination
            || directory.startsWith(`${destination}/`) === true
          )
          && (
            holdingMount === undefined
            || destination.length > normalizeMountPath(holdingMount['Destination']).length
          )
        ) {
          holdingMount = mount;
        }
      }

      if (
        holdingMount !== undefined
        && holdingMount['Type'] === 'volume'
        && holdingMount['Name'] !== undefined
      ) {
        outpostDataVolumes.add(holdingMount['Name']);
      }
    }

    for (const mountPath of backupPaths) {
      const backupMount: Recreate_RecreateContainer_BackupMount = (container['Mounts'] ?? []).find((mount) => normalizeMountPath(mount['Destination']) === mountPath);
      const volumeName: Recreate_RecreateContainer_VolumeName = (backupMount !== undefined && backupMount['Name'] !== undefined) ? backupMount['Name'] : '';

      const pathSource: Recreate_RecreateContainer_PathSource = (labelBackupPaths.includes(mountPath) === true) ? BACKUP_VOLUMES_LABEL : BACKUP_VOLUMES_SETTING;

      if (outpostDataVolumes.has(volumeName) === true) {
        return {
          status: 'failed',
          detail: `Invalid ${pathSource} path "${mountPath}" on ${plan['name']}: volume ${volumeName} also holds Outpost's own data, so Outpost cannot back it up. Outpost did not stop or remove any container`,
        };
      }

      volumeNames.set(mountPath, volumeName);
    }

    // A restore empties the volume and puts older files back, which would pull data out from under any other container using it.
    let otherContainers: Recreate_RecreateContainer_OtherContainers = [];

    try {
      otherContainers = (await engine.listContainers(true)).filter((other) => other['Id'] !== container['Id']);
    } catch (error) {
      const listErrorMessage: Recreate_RecreateContainer_ListErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      return {
        status: 'failed',
        detail: `Cannot back up volumes for ${plan['name']} because Outpost could not check which other containers mount them: ${listErrorMessage}. Outpost did not stop or remove any container`,
      };
    }

    for (const mountPath of backupPaths) {
      const sharedVolumeName: Recreate_RecreateContainer_VolumeName = volumeNames.get(mountPath) ?? '';
      const sharedWith: Recreate_RecreateContainer_SharedWith = otherContainers.filter((other) => (other['Mounts'] ?? []).some((mount) => mount['Type'] === 'volume' && mount['Name'] === sharedVolumeName)).map((other) => (other['Names'][0] ?? other['Id']).replace('/', '')).sort();

      const sharedPathSource: Recreate_RecreateContainer_PathSource = (labelBackupPaths.includes(mountPath) === true) ? BACKUP_VOLUMES_LABEL : BACKUP_VOLUMES_SETTING;

      if (sharedWith.length > 0) {
        return {
          status: 'failed',
          detail: `Invalid ${sharedPathSource} path "${mountPath}" on ${plan['name']}: volume ${sharedVolumeName} is also mounted by ${sharedWith.join(', ')}. A restore would empty it and put back older files under those containers, so Outpost only backs up volumes that no other container mounts, running or stopped. Outpost did not stop or remove any container`,
        };
      }
    }

    // The volumes' real size is unknown until they are copied, so plan for the whole limit.
    const snapshotDirectory: Recreate_RecreateContainer_SnapshotDirectory = options['volumeBackupDirectory'] ?? tmpdir();
    const neededBytes: Recreate_RecreateContainer_NeededBytes = freeSpaceNeeded((options['volumeBackupMaxMib'] ?? DEFAULT_VOLUME_BACKUP_MAX_MIB) * 1024 * 1024);
    let freeBytes: Recreate_RecreateContainer_FreeBytes = undefined;

    try {
      freeBytes = (dependencies['freeDiskBytes'] ?? readFreeDiskBytes)(snapshotDirectory);
    } catch (error) {
      const freeSpaceErrorMessage: Recreate_RecreateContainer_FreeSpaceErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      if (dependencies['logWarn'] !== undefined) {
        dependencies.logWarn(`Could not check free disk space on ${snapshotDirectory} before backing up volumes for ${plan['name']}: ${freeSpaceErrorMessage}. Backing up anyway`);
      }
    }

    if (freeBytes !== undefined && freeBytes < neededBytes) {
      return {
        status: 'skipped',
        detail: `Not enough free disk space for the volume backup: need ${formatByteSize(neededBytes)}, have ${formatByteSize(freeBytes)} on ${snapshotDirectory}. Outpost did not stop or remove any container`,
        summary: 'Not enough free disk space for the volume backup',
      };
    }
  }

  // Rolling back to a container that was already unhealthy gains nothing, so its replacement only has to keep running.
  const previouslyUnhealthy: Recreate_RecreateContainer_PreviouslyUnhealthy = previousHealth !== undefined && previousHealth['Status'] === 'unhealthy';
  let renamed: Recreate_RecreateContainer_Renamed = false;
  let replacementStarted: Recreate_RecreateContainer_ReplacementStarted = false;
  let newId: Recreate_RecreateContainer_NewId = undefined;
  let newImageId: Recreate_RecreateContainer_NewImageId = undefined;
  let lastHealthDiagnostic: Recreate_RecreateContainer_LastHealthDiagnostic = undefined;
  const snapshots: Recreate_RecreateContainer_Snapshots = [];
  let stagingDirectory: Recreate_RecreateContainer_StagingDirectory = undefined;
  const maxMib: Recreate_RecreateContainer_MaxMib = options['volumeBackupMaxMib'] ?? DEFAULT_VOLUME_BACKUP_MAX_MIB;
  const folderKey: Recreate_RecreateContainer_FolderKey = backupFolderKey(plan['name']);

  // What Outpost did and saw, in order, for the README of a failed update.
  const timeline: Recreate_RecreateContainer_Timeline = [];

  /**
   * Recreate - Recreate Container - Record Event.
   *
   * Adds one step to the timeline, stamped with the current time, so a
   * failed update's README can tell the story from start to rollback.
   *
   * @param {string} event - Event.
   *
   * @returns {void}
   *
   * @since 1.3.0
   */
  const recordEvent: Recreate_RecreateContainer_RecordEvent = (event) => {
    timeline.push({
      at: dependencies.now().toISOString(),
      event,
    });

    return;
  };

  try {
    await engine.stopContainer(container['Id'], options['stopTimeoutSeconds']);

    recordEvent(`Stopped the old container ${container['Id']}`);

    if (backupPaths.length > 0 && engine['getContainerArchive'] !== undefined) {
      const backupBaseDirectory: Recreate_RecreateContainer_BackupBaseDirectory = options['volumeBackupDirectory'] ?? tmpdir();
      const maxBytes: Recreate_RecreateContainer_MaxBytes = maxMib * 1024 * 1024;
      let totalSnapshotBytes: Recreate_RecreateContainer_TotalSnapshotBytes = 0;
      let snapshotIndex: Recreate_RecreateContainer_SnapshotIndex = 0;

      mkdirSync(backupBaseDirectory, {
        recursive: true,
        mode: parseInt('700', 8),
      });

      stagingDirectory = mkdtempSync(join(backupBaseDirectory, `${VOLUME_BACKUP_STAGING_PREFIX}${folderKey}-`));

      try {
        for (const mountPath of backupPaths) {
          const archiveFile: Recreate_RecreateContainer_ArchiveFile = join(stagingDirectory, `volume-${String(snapshotIndex)}.tar`);
          const remainingBytes: Recreate_RecreateContainer_RemainingBytes = maxBytes - totalSnapshotBytes;
          const bytesWritten: Recreate_RecreateContainer_BytesWritten = await engine.getContainerArchive(container['Id'], mountPath, archiveFile, remainingBytes);

          totalSnapshotBytes += bytesWritten;
          snapshotIndex += 1;

          recordEvent(`Took a snapshot of ${mountPath} (${String(bytesWritten)} bytes)`);

          snapshots.push({
            mountPath,
            archiveFile,
          });
        }
      } catch (snapshotError) {
        const snapshotErrorMessage: Recreate_RecreateContainer_SnapshotErrorMessage = (snapshotError instanceof Error) ? snapshotError['message'] : String(snapshotError);

        removeStagingDirectory(stagingDirectory, dependencies);
        stagingDirectory = undefined;

        try {
          await engine.startContainer(container['Id']);
        } catch (restartError) {
          const restartErrorMessage: Recreate_RecreateContainer_RestartErrorMessage = (restartError instanceof Error) ? restartError['message'] : String(restartError);

          return {
            status: 'failed',
            detail: `Volume snapshot failed for ${plan['name']}: ${snapshotErrorMessage}; restarting the previous container also failed: ${restartErrorMessage}`,
          };
        }

        return {
          status: 'failed',
          detail: `Volume snapshot failed for ${plan['name']}: ${snapshotErrorMessage}; restarted the previous container without starting a replacement`,
        };
      }
    }

    await engine.renameContainer(container['Id'], previousName);

    renamed = true;

    recordEvent(`Renamed the old container to ${previousName}`);

    newId = await engine.createContainer(plan['name'], plan['body']);

    recordEvent(`Created the new container ${newId} from ${reference}`);

    for (const extraNetwork of plan['extraNetworks']) {
      await engine.connectNetwork(extraNetwork['name'], newId, extraNetwork['endpoint']);
    }

    const created: Recreate_RecreateContainer_Created = await engine.inspectContainer(newId);
    const initialRestartCount: Recreate_RecreateContainer_InitialRestartCount = created['RestartCount'] ?? 0;

    newImageId = created['Image'];
    replacementStarted = true;

    await engine.startContainer(newId);

    recordEvent('Started the new container');

    const healthNote: Recreate_RecreateContainer_HealthNote = await waitUntilHealthy(newId, initialRestartCount, previouslyUnhealthy, options, dependencies, (diagnostic) => {
      lastHealthDiagnostic = diagnostic;

      return;
    }, (summary) => {
      recordEvent(summary);

      return;
    });

    await engine.removeContainer(container['Id']);

    if (stagingDirectory !== undefined) {
      removeStagingDirectory(stagingDirectory, dependencies);
    }

    const snapshotNoun: Recreate_RecreateContainer_SnapshotNoun = (snapshots.length === 1) ? 'volume' : 'volumes';
    const snapshotNote: Recreate_RecreateContainer_SnapshotNote = (snapshots.length > 0) ? `; snapshotted ${String(snapshots.length)} ${snapshotNoun} (${backupPaths.join(', ')}) before update` : '';

    return {
      status: 'updated',
      detail: `Recreated with ${reference}${healthNote}${snapshotNote}`,
    };
  } catch (error) {
    const errorMessage: Recreate_RecreateContainer_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);
    const failedAt: Recreate_RecreateContainer_FailedAt = dependencies.now().getTime();

    recordEvent(`Decided the update failed: ${errorMessage}`);

    if (rollback === false && newId !== undefined) {
      if (stagingDirectory !== undefined) {
        removeStagingDirectory(stagingDirectory, dependencies);
      }

      const keptAt: Recreate_RecreateContainer_KeptAt = dependencies.now().toISOString();
      const keptTimestamp: Recreate_RecreateContainer_KeptTimestamp = `${keptAt.slice(0, 4)}${keptAt.slice(5, 7)}${keptAt.slice(8, 13)}${keptAt.slice(14, 16)}${keptAt.slice(17, 19)}Z`;
      const keptName: Recreate_RecreateContainer_KeptName = `${plan['name']}-outpost-kept-${keptTimestamp}`;

      try {
        await engine.renameContainer(container['Id'], keptName);
      } catch (keepError) {
        const keepErrorMessage: Recreate_RecreateContainer_KeepErrorMessage = (keepError instanceof Error) ? keepError['message'] : String(keepError);

        return {
          status: 'failed',
          detail: `${errorMessage}; rollback was disabled, but Outpost could not move previous container ${container['Id']} (image ${container['Image']}) from ${previousName} to ${keptName}: ${keepErrorMessage}. Remove or rename ${previousName} before retrying`,
          summary: `Replacement failed and Outpost could not preserve the previous container as ${keptName}`,
        };
      }

      return {
        status: 'kept-unhealthy',
        detail: `${errorMessage}; rollback was disabled, so replacement container ${newId} was kept as Docker left it. Previous container ${container['Id']} (image ${container['Image']}) was renamed to ${keptName} and remains stopped; start or remove ${keptName} when recovery is complete`,
        summary: `Replacement failed its startup check; previous container kept as ${keptName}`,
      };
    }

    let rollbackMessage: Recreate_RecreateContainer_RollbackMessage = 'rolled back to the previous container';
    let rollbackSummary: Recreate_RecreateContainer_RollbackSummary = undefined;
    let capture: Recreate_RecreateContainer_Capture = undefined;
    let readmeOutcome: Recreate_RecreateContainer_ReadmeOutcome = 'Outpost restarted the old version.';
    const restoreNeeded: Recreate_RecreateContainer_RestoreNeeded = (
      replacementStarted === true
      && snapshots.length > 0
      && engine['putContainerArchive'] !== undefined
    );

    // Put the old container back exactly where it was.
    try {
      if (newId !== undefined) {
        if (lastHealthDiagnostic !== undefined && dependencies['logWarn'] !== undefined) {
          dependencies.logWarn(`Removing failed replacement container ${plan['name']} (${newId}) before rollback (${lastHealthDiagnostic})`);
        }

        // Keep what the failed version left in its volumes, so someone can find out what went wrong before the restore replaces it.
        if (restoreNeeded === true) {
          capture = await captureFailedUpdate(newId, backupPaths, {
            containerName: plan['name'],
            folderKey,
            oldImage: container['Config']['Image'] ?? container['Image'],
            oldImageId: container['Image'],
            newImage: reference,
            newImageId: newImageId ?? 'not available',
            reason: errorMessage,
            healthDetails: lastHealthDiagnostic,
            maxMib,
            failedAt,
            timeline,
          }, options, dependencies);
        }

        await engine.removeContainer(newId);

        recordEvent('Removed the failed container');
      }

      // Volumes are untouched until the replacement runs, so the snapshots are only needed after it started.
      if (replacementStarted === false && stagingDirectory !== undefined) {
        removeStagingDirectory(stagingDirectory, dependencies);
        stagingDirectory = undefined;
      }

      if (restoreNeeded === true && engine['putContainerArchive'] !== undefined) {
        // Emptying a volume first only happens when a copy of the failed version's data is safely kept.
        const keptDirectory: Recreate_RecreateContainer_KeptDirectory = (capture !== undefined && capture['saved'] === true) ? capture['directory'] : undefined;
        const exactRestoreImage: Recreate_RecreateContainer_ExactRestoreImage = (keptDirectory !== undefined) ? restoreHelperImage : undefined;
        const captureTimestamp: Recreate_RecreateContainer_CaptureTimestamp = (capture !== undefined) ? capture['timestamp'] : '';
        const copyNote: Recreate_RecreateContainer_CopyNote = (keptDirectory !== undefined) ? `; a copy of the failed update's volume data is kept at ${keptDirectory}` : '';
        const mergedPaths: Recreate_RecreateContainer_MergedPaths = [];
        const mergeReasons: Recreate_RecreateContainer_MergeReasons = [];
        const restoreHelperIds: Recreate_RecreateContainer_RestoreHelperIds = [];
        let snapshotIndex: Recreate_RecreateContainer_RestoreIndex = 0;

        for (const snapshot of snapshots) {
          const parentPath: Recreate_RecreateContainer_ParentPath = posix.dirname(snapshot['mountPath']);
          const restoreVolumeName: Recreate_RecreateContainer_VolumeName = volumeNames.get(snapshot['mountPath']) ?? '';

          try {
            let emptied: Recreate_RecreateContainer_Emptied = false;

            if (exactRestoreImage !== undefined) {
              // Another container may have started using the volume since the check before the update, and emptying it would pull files out from under it. Only containers this update created or runs in are left out, by exact id, because labels and names can be copied.
              const mergeReason: Recreate_RecreateContainer_MergeReason = await findVolumeUser(restoreVolumeName, [
                container['Id'],
                newId,
                restoreSelfId,
                ...restoreHelperIds,
              ], engine);

              if (mergeReason === undefined) {
                await emptyVolume(restoreVolumeName, exactRestoreImage, `${plan['name']}-outpost-restore-${captureTimestamp}-${String(snapshotIndex)}`, plan['name'], restoreHelperIds, dependencies);

                emptied = true;

                recordEvent(`Emptied volume ${restoreVolumeName} with a restore helper`);
              } else {
                mergedPaths.push(snapshot['mountPath']);

                mergeReasons.push(mergeReason['reason']);

                recordEvent(`Did not empty volume ${restoreVolumeName} because ${mergeReason['event']}`);
              }
            }

            await engine.putContainerArchive(container['Id'], parentPath, snapshot['archiveFile']);

            recordEvent((emptied === true) ? `Restored the snapshot of ${snapshot['mountPath']}` : `Copied the snapshot of ${snapshot['mountPath']} back over the current contents`);
          } catch (restoreError) {
            const restoreErrorMessage: Recreate_RecreateContainer_RestoreErrorMessage = (restoreError instanceof Error) ? restoreError['message'] : String(restoreError);

            recordEvent(`Could not restore ${snapshot['mountPath']}: ${restoreErrorMessage}`);

            const noteWritten: Recreate_RecreateContainer_NoteWritten = (stagingDirectory !== undefined) ? preserveStagingDirectory(stagingDirectory, dependencies) : true;
            const noteSuffix: Recreate_RecreateContainer_NoteSuffix = (noteWritten === true) ? '' : '; the recovery note could not be written, so a restart after the grace period may remove this folder';

            writeFailedUpdateReadme(capture, `Outpost could not finish restoring the volumes. ${snapshot['mountPath']}: ${restoreErrorMessage}. The old container is stopped and named ${previousName}. The snapshots taken before the update are kept at ${stagingDirectory ?? ''}. Restore them by hand, then rename the old container back to ${plan['name']} and start it.`, dependencies);

            return {
              status: 'failed',
              detail: `${errorMessage}; volume restore failed for ${snapshot['mountPath']}: ${restoreErrorMessage}. Previous container ${container['Id']} was left stopped and is still named ${previousName}; staged snapshot archives were preserved at ${stagingDirectory ?? ''}${noteSuffix}${copyNote}`,
            };
          }

          snapshotIndex += 1;
        }

        if (stagingDirectory !== undefined) {
          removeStagingDirectory(stagingDirectory, dependencies);
          stagingDirectory = undefined;
        }

        const restoreNoun: Recreate_RecreateContainer_RestoreNoun = (snapshots.length === 1) ? 'snapshot' : 'snapshots';

        if (exactRestoreImage !== undefined && mergedPaths.length > 0) {
          const mergedPronoun: Recreate_RecreateContainer_MergedPronoun = (mergedPaths.length === 1) ? 'it' : 'them';
          const mergedSnapshotNote: Recreate_RecreateContainer_MergedSnapshotNote = (mergedPaths.length === 1) ? 'That snapshot was' : 'Those snapshots were';

          rollbackMessage = `rolled back to the previous container and restored ${String(snapshots.length)} volume ${restoreNoun} (${backupPaths.join(', ')}), but copied ${mergedPaths.join(', ')} back over the current contents instead of emptying ${mergedPronoun} first because ${mergeReasons.join(' and ')}, so newer files from the failed update may remain; check ${mergedPronoun} by hand${copyNote}`;
          rollbackSummary = 'Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain';
          readmeOutcome = `Outpost stopped the new version and saved a copy of its Docker volumes in this folder. Then it restored the snapshot it took before the update into each backed-up volume and restarted the old version. It emptied each volume first, except ${mergedPaths.join(', ')}: ${mergeReasons.join('; ')}. ${mergedSnapshotNote} copied back over the current contents, so files the failed version created may still be there. Check ${mergedPronoun} by hand.`;
        } else if (exactRestoreImage !== undefined) {
          rollbackMessage = `rolled back to the previous container and restored ${String(snapshots.length)} volume ${restoreNoun} exactly (${backupPaths.join(', ')})${copyNote}`;
          readmeOutcome = 'Outpost stopped the new version and saved a copy of its Docker volumes in this folder. Then it emptied each backed-up volume, restored the snapshot it took before the update so the volumes match that moment exactly, and restarted the old version.';
        } else {
          const captureProblem: Recreate_RecreateContainer_CaptureProblem = (capture !== undefined && capture['problem'] !== undefined) ? capture['problem'] : 'Outpost could not run the restore helper';
          const readmeNote: Recreate_RecreateContainer_ReadmeNote = (capture !== undefined && capture['directory'] !== undefined) ? `; details are in ${capture['directory']}` : '';

          rollbackMessage = `rolled back to the previous container and restored ${String(snapshots.length)} volume ${restoreNoun} (${backupPaths.join(', ')}) over the current volume contents because Outpost could not keep a copy of the failed update's volume data (${captureProblem}); newer files from the failed update may remain, so check these volumes by hand${readmeNote}`;
          rollbackSummary = 'Rolled back; check the backed-up volumes by hand because newer files from the failed update may remain';
          readmeOutcome = 'Outpost could not save a full copy of the failed version\'s volumes, so it did not empty them. It copied the snapshot taken before the update back over the current contents and restarted the old version. Files the failed version created may still be in the volumes, so check them by hand.';
        }
      }

      if (renamed === true) {
        await engine.renameContainer(container['Id'], plan['name']);

        recordEvent(`Renamed the old container back to ${plan['name']}`);
      }

      await engine.startContainer(container['Id']);

      recordEvent('Started the old container');

      writeFailedUpdateReadme(capture, readmeOutcome, dependencies);
    } catch (rollbackError) {
      const rollbackErrorMessage: Recreate_RecreateContainer_RollbackErrorMessage = (rollbackError instanceof Error) ? rollbackError['message'] : String(rollbackError);

      recordEvent(`Rollback failed: ${rollbackErrorMessage}`);

      rollbackMessage = `rollback failed: ${rollbackErrorMessage}`;

      if (stagingDirectory !== undefined) {
        const noteWritten: Recreate_RecreateContainer_NoteWritten = preserveStagingDirectory(stagingDirectory, dependencies);
        const noteSuffix: Recreate_RecreateContainer_NoteSuffix = (noteWritten === true) ? '' : '; the recovery note could not be written, so a restart after the grace period may remove this folder';

        rollbackMessage = `${rollbackMessage}; staged snapshot archives were preserved at ${stagingDirectory}${noteSuffix}`;
      }

      const stagingNote: Recreate_RecreateContainer_StagingNote = (stagingDirectory !== undefined) ? ` The snapshots taken before the update are kept at ${stagingDirectory}.` : '';

      writeFailedUpdateReadme(capture, `Outpost could not finish the rollback: ${rollbackErrorMessage}.${stagingNote}`, dependencies);

      return {
        status: 'failed',
        detail: `${errorMessage}; ${rollbackMessage}`,
      };
    }

    return {
      status: 'rolled-back',
      detail: `${errorMessage}; ${rollbackMessage}`,
      ...((rollbackSummary !== undefined) ? { summary: rollbackSummary } : {}),
    };
  }
}

/**
 * Recreate - Capture Failed Update.
 *
 * Stops the failed replacement and saves a copy of each backed-up volume and
 * its whole log in a new failed-update folder. Never throws; a copy that
 * fails or passes the size limit is deleted and reported instead.
 *
 * @param {Recreate_CaptureFailedUpdate_Id}           id           - Id.
 * @param {Recreate_CaptureFailedUpdate_MountPaths}   mountPaths   - Mount paths.
 * @param {Recreate_CaptureFailedUpdate_Facts}        facts        - Facts.
 * @param {Recreate_CaptureFailedUpdate_Options}      options      - Options.
 * @param {Recreate_CaptureFailedUpdate_Dependencies} dependencies - Dependencies.
 *
 * @returns {Recreate_CaptureFailedUpdate_Returns}
 *
 * @since 1.3.0
 */
async function captureFailedUpdate(id: Recreate_CaptureFailedUpdate_Id, mountPaths: Recreate_CaptureFailedUpdate_MountPaths, facts: Recreate_CaptureFailedUpdate_Facts, options: Recreate_CaptureFailedUpdate_Options, dependencies: Recreate_CaptureFailedUpdate_Dependencies): Recreate_CaptureFailedUpdate_Returns {
  const engine: Recreate_CaptureFailedUpdate_Engine = dependencies['engine'];
  const capturedAt: Recreate_CaptureFailedUpdate_CapturedAt = dependencies.now().toISOString();
  const timestamp: Recreate_CaptureFailedUpdate_Timestamp = `${capturedAt.slice(0, 4)}${capturedAt.slice(5, 7)}${capturedAt.slice(8, 13)}${capturedAt.slice(14, 16)}${capturedAt.slice(17, 19)}Z`;
  const baseDirectory: Recreate_CaptureFailedUpdate_BaseDirectory = options['failedUpdateDirectory'];
  const capture: Recreate_CaptureFailedUpdate_Capture = {
    ...facts,
    capturedAt,
    timestamp,
    directory: undefined,
    saved: false,
    problem: undefined,
    archives: [],
    logNote: '',
    oldDigest: await findRepoDigest(facts['oldImageId'], engine),
    newDigest: await findRepoDigest(facts['newImageId'], engine),
  };

  /**
   * Recreate - Capture Failed Update - Record Event.
   *
   * Adds one capture step to the shared timeline, stamped with the
   * current time.
   *
   * @param {string} event - Event.
   *
   * @returns {void}
   *
   * @since 1.3.0
   */
  const recordEvent: Recreate_CaptureFailedUpdate_RecordEvent = (event) => {
    facts['timeline'].push({
      at: dependencies.now().toISOString(),
      event,
    });

    return;
  };

  if (baseDirectory === undefined) {
    Reflect.set(capture, 'problem', 'no folder is set for failed-update copies');

    return capture;
  }

  try {
    await engine.stopContainer(id, options['stopTimeoutSeconds']);

    recordEvent('Stopped the failed container');
  } catch (error) {
    const stopErrorMessage: Recreate_CaptureFailedUpdate_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    Reflect.set(capture, 'problem', `could not stop the failed container: ${stopErrorMessage}`);

    return capture;
  }

  const directory: Recreate_CaptureFailedUpdate_Directory = join(baseDirectory, `${FAILED_UPDATE_PREFIX}${facts['folderKey']}-${timestamp}`);

  try {
    mkdirSync(baseDirectory, {
      recursive: true,
      mode: parseInt('700', 8),
    });

    mkdirSync(directory, { mode: parseInt('700', 8) });
  } catch (error) {
    const folderErrorMessage: Recreate_CaptureFailedUpdate_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    Reflect.set(capture, 'problem', `could not create a folder in ${baseDirectory}: ${folderErrorMessage}`);

    return capture;
  }

  Reflect.set(capture, 'directory', directory);

  const maxBytes: Recreate_CaptureFailedUpdate_MaxBytes = facts['maxMib'] * 1024 * 1024;
  let totalBytes: Recreate_CaptureFailedUpdate_TotalBytes = 0;
  let archiveIndex: Recreate_CaptureFailedUpdate_ArchiveIndex = 0;
  const neededBytes: Recreate_CaptureFailedUpdate_NeededBytes = freeSpaceNeeded(maxBytes);
  let freeBytes: Recreate_CaptureFailedUpdate_FreeBytes = undefined;

  try {
    freeBytes = (dependencies['freeDiskBytes'] ?? readFreeDiskBytes)(baseDirectory);
  } catch (error) {
    const freeSpaceErrorMessage: Recreate_CaptureFailedUpdate_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    if (dependencies['logWarn'] !== undefined) {
      dependencies.logWarn(`Could not check free disk space on ${baseDirectory} before keeping a copy of the failed update of ${facts['containerName']}: ${freeSpaceErrorMessage}. Copying anyway`);
    }
  }

  const enoughSpace: Recreate_CaptureFailedUpdate_EnoughSpace = freeBytes === undefined || freeBytes >= neededBytes;

  // Never start a copy that could fill the disk; without the copy, the restore falls back to a merge.
  if (enoughSpace === false) {
    const freeText: Recreate_CaptureFailedUpdate_LogBytesNote = formatByteSize(freeBytes ?? 0);

    recordEvent(`Skipped the volume copies: not enough free disk space (need ${formatByteSize(neededBytes)}, have ${freeText})`);

    Reflect.set(capture, 'problem', `Not enough free disk space for the copy: need ${formatByteSize(neededBytes)}, have ${freeText} on ${baseDirectory}`);
  }

  // Volume copies come first because an exact restore needs all of them; the log gets whatever room is left.
  for (const mountPath of (enoughSpace === true) ? mountPaths : []) {
    const fileName: Recreate_CaptureFailedUpdate_FileName = `volume-${String(archiveIndex)}.tar`;

    try {
      if (engine['getContainerArchive'] === undefined) {
        throw new Error('container archive support is unavailable');
      }

      const archiveBytes: Recreate_CaptureFailedUpdate_ArchiveBytes = await engine.getContainerArchive(id, mountPath, join(directory, fileName), maxBytes - totalBytes);

      totalBytes += archiveBytes;

      recordEvent(`Saved a copy of ${mountPath} as ${fileName} (${String(archiveBytes)} bytes)`);
    } catch (error) {
      const archiveErrorMessage: Recreate_CaptureFailedUpdate_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      for (const archive of capture['archives']) {
        rmSync(join(directory, archive['fileName']), { force: true });
      }

      rmSync(join(directory, fileName), { force: true });

      recordEvent(`Could not save a copy of ${mountPath}: ${archiveErrorMessage}. Deleted the partial copies`);

      Reflect.set(capture, 'archives', []);
      Reflect.set(capture, 'problem', `Outpost could not save a copy of ${mountPath}: ${archiveErrorMessage}`);

      totalBytes = 0;

      break;
    }

    capture['archives'].push({
      mountPath,
      fileName,
    });

    archiveIndex += 1;
  }

  if (capture['problem'] === undefined) {
    Reflect.set(capture, 'saved', true);
  }

  if (engine['streamContainerLogs'] === undefined) {
    Reflect.set(capture, 'logNote', 'No container.log. This Docker connection cannot read container logs.');

    return capture;
  }

  // On a nearly full disk the log only gets what is free above the safety margin.
  const logBudget: Recreate_CaptureFailedUpdate_LogBudget = (enoughSpace === true) ? Math.max(maxBytes - totalBytes, 0) : Math.min(maxBytes, Math.max((freeBytes ?? 0) - (neededBytes - maxBytes), 0));
  const budgetText: Recreate_CaptureFailedUpdate_LogBytesNote = (enoughSpace === true) ? `the space left under the volume backup limit (${String(facts['maxMib'])} MiB)` : 'the free disk space Outpost could use';

  if (logBudget === 0) {
    recordEvent((enoughSpace === true) ? 'Skipped container.log: the volume copies used the whole volume backup limit' : 'Skipped container.log: not enough free disk space');

    Reflect.set(capture, 'logNote', (enoughSpace === true) ? `No container.log. The volume copies used the whole volume backup limit (${String(facts['maxMib'])} MiB).` : 'No container.log. There was not enough free disk space left to save it.');

    return capture;
  }

  try {
    // Docker only returns lines written before "until", so the log ends where Outpost decided the update failed.
    const log: Recreate_CaptureFailedUpdate_LogResult = await engine.streamContainerLogs(id, join(directory, 'container.log'), logBudget, Math.ceil(facts['failedAt'] / 1000));
    const shortenedNote: Recreate_CaptureFailedUpdate_ShortenedNote = (log['omittedBytes'] > 0) ? ` It was bigger than ${budgetText}, so Outpost kept the beginning and the end and left out ${String(log['omittedBytes'])} bytes in the middle, at the line that says how many bytes were left out.` : '';
    const logBytesNote: Recreate_CaptureFailedUpdate_LogBytesNote = (log['omittedBytes'] > 0) ? `the log was ${String(log['totalBytes'])} bytes; ${String(log['omittedBytes'])} bytes in the middle were left out` : `${String(log['totalBytes'])} bytes`;

    recordEvent(`Saved container.log (${logBytesNote})`);

    Reflect.set(capture, 'logNote', `container.log  Everything the failed container printed (stdout and stderr), with Docker's time on each line, from its first start until Outpost decided it failed.${shortenedNote} Logs may contain sensitive data, such as passwords or personal details, so share this file with care.`);
  } catch (error) {
    const logsErrorMessage: Recreate_CaptureFailedUpdate_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    recordEvent(`Could not save container.log: ${logsErrorMessage}`);

    Reflect.set(capture, 'logNote', `No container.log. Outpost could not save the container's log: ${logsErrorMessage}.`);
  }

  return capture;
}

/**
 * Recreate - Find Repo Digest.
 *
 * Returns the first registry digest Docker knows for an image, or "not
 * available" when the image has none or cannot be inspected.
 *
 * @param {Recreate_FindRepoDigest_ImageId} imageId - Image id.
 * @param {Recreate_FindRepoDigest_Engine}  engine  - Engine.
 *
 * @returns {Recreate_FindRepoDigest_Returns}
 *
 * @since 1.3.0
 */
async function findRepoDigest(imageId: Recreate_FindRepoDigest_ImageId, engine: Recreate_FindRepoDigest_Engine): Recreate_FindRepoDigest_Returns {
  try {
    const image: Recreate_FindRepoDigest_Image = await engine.inspectImage(imageId);

    if (
      image === undefined
      || image['RepoDigests'] === undefined
      || image['RepoDigests'] === null
    ) {
      return 'not available';
    }

    return image['RepoDigests'][0] ?? 'not available';
  } catch {
    return 'not available';
  }
}

/**
 * Recreate - Write Failed Update Readme.
 *
 * Writes README.txt into a failed-update folder: what happened, what Outpost
 * did, what the folder holds, how to look inside, and how to delete it. Then
 * removes the container's oldest failed-update folders. Never throws.
 *
 * @param {Recreate_WriteFailedUpdateReadme_Capture}      capture      - Capture.
 * @param {Recreate_WriteFailedUpdateReadme_Outcome}      outcome      - Outcome.
 * @param {Recreate_WriteFailedUpdateReadme_Dependencies} dependencies - Dependencies.
 *
 * @returns {Recreate_WriteFailedUpdateReadme_Returns}
 *
 * @since 1.3.0
 */
function writeFailedUpdateReadme(capture: Recreate_WriteFailedUpdateReadme_Capture, outcome: Recreate_WriteFailedUpdateReadme_Outcome, dependencies: Recreate_WriteFailedUpdateReadme_Dependencies): Recreate_WriteFailedUpdateReadme_Returns {
  if (capture === undefined || capture['directory'] === undefined) {
    return;
  }

  const directory: Recreate_WriteFailedUpdateReadme_Directory = capture['directory'];
  const firstArchive: Recreate_WriteFailedUpdateReadme_FirstArchive = capture['archives'][0];
  const contentLines: Recreate_WriteFailedUpdateReadme_ContentLines = (capture['archives'].length > 0) ? capture['archives'].map((archive) => `${archive['fileName'].padEnd(13)}  Copy of ${archive['mountPath']} from the failed new version`) : [`No volume copies. ${capture['problem'] ?? 'Outpost did not save any'}. The copies count against the volume backup limit (${String(capture['maxMib'])} MiB), and partial copies were deleted.`];
  const timelineLines: Recreate_WriteFailedUpdateReadme_TimelineLines = capture['timeline'].map((entry) => `${entry['at']}  ${entry['event']}`);
  const lines: Recreate_WriteFailedUpdateReadme_Lines = [
    'Outpost kept this folder after a failed update',
    '==============================================',
    '',
    `Container:     ${capture['containerName']}`,
    `Time (UTC):    ${capture['capturedAt']}`,
    `Old image:     ${capture['oldImage']}`,
    `Old image ID:  ${capture['oldImageId']}`,
    `Old digest:    ${capture['oldDigest']}`,
    `New image:     ${capture['newImage']}`,
    `New image ID:  ${capture['newImageId']}`,
    `New digest:    ${capture['newDigest']}`,
    '',
    'Why the update failed',
    '---------------------',
    capture['reason'],
    ...((capture['healthDetails'] !== undefined) ? [`Health check details: ${capture['healthDetails']}`] : []),
    '',
    'What Outpost did',
    '----------------',
    outcome,
    '',
    'What is in this folder',
    '----------------------',
    ...contentLines,
    capture['logNote'],
    '',
    ...((firstArchive !== undefined) ? [
      'How to look inside',
      '------------------',
      'From this folder, list what an archive holds:',
      `  tar -tvf ${firstArchive['fileName']}`,
      'Unpack it into a new folder to read the files:',
      `  mkdir inspect && tar -xf ${firstArchive['fileName']} -C inspect`,
      'Do not copy these files into the running container unless you are sure you want the failed version\'s data back.',
      '',
    ] : []),
    'What happened, step by step',
    '---------------------------',
    'Times are UTC. container.log has Docker\'s time on each line, so you can read the two side by side.',
    ...timelineLines,
    '',
    'When you are done',
    '-----------------',
    'Delete this folder:',
    `  rm -rf "${directory}"`,
    'That path is inside the Outpost container. On the host, delete the same folder in Outpost\'s data volume.',
    `It stays until you delete it. Outpost keeps the ${String(FAILED_UPDATE_RETENTION)} newest of these folders for each container and deletes older ones when another update fails. Restarting Outpost never deletes them.`,
    '',
  ];

  try {
    writeFileSync(join(directory, 'README.txt'), lines.join('\n'), {
      flag: 'wx',
      mode: parseInt('600', 8),
    });
  } catch (error) {
    const errorMessage: Recreate_WriteFailedUpdateReadme_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    if (dependencies['logWarn'] !== undefined) {
      dependencies.logWarn(`Could not write README.txt in the failed-update folder ${directory}: ${errorMessage}`);
    }
  }

  pruneFailedUpdateCaptures(dirname(directory), capture['containerName'], FAILED_UPDATE_RETENTION, (message) => {
    if (dependencies['logWarn'] !== undefined) {
      dependencies.logWarn(message);
    }

    return;
  });

  return;
}

/**
 * Recreate - Empty Volume.
 *
 * Empties one Docker volume with a short-lived helper from Outpost's image that
 * mounts only that volume, with no network or extra privileges, and records its
 * id in the helper ids before removing it. Throws when the helper fails.
 *
 * @param {Recreate_EmptyVolume_VolumeName}    volumeName    - Volume name.
 * @param {Recreate_EmptyVolume_HelperImage}   helperImage   - Helper image.
 * @param {Recreate_EmptyVolume_HelperName}    helperName    - Helper name.
 * @param {Recreate_EmptyVolume_ContainerName} containerName - Container name.
 * @param {Recreate_EmptyVolume_HelperIds}     helperIds     - Helper ids.
 * @param {Recreate_EmptyVolume_Dependencies}  dependencies  - Dependencies.
 *
 * @returns {Recreate_EmptyVolume_Returns}
 *
 * @since 1.3.0
 */
async function emptyVolume(volumeName: Recreate_EmptyVolume_VolumeName, helperImage: Recreate_EmptyVolume_HelperImage, helperName: Recreate_EmptyVolume_HelperName, containerName: Recreate_EmptyVolume_ContainerName, helperIds: Recreate_EmptyVolume_HelperIds, dependencies: Recreate_EmptyVolume_Dependencies): Recreate_EmptyVolume_Returns {
  const engine: Recreate_EmptyVolume_Engine = dependencies['engine'];

  if (engine['waitContainer'] === undefined || volumeName === '') {
    throw new Error('the restore helper cannot run on this Docker connection');
  }

  const helperId: Recreate_EmptyVolume_HelperId = await engine.createContainer(helperName, {
    Image: helperImage,
    Entrypoint: ['find'],
    Cmd: [
      restoreHelperTarget,
      '-xdev',
      '-mindepth',
      '1',
      '-delete',
    ],
    User: '0:0',
    Labels: {
      [ENABLE_LABEL]: 'false',
      [RESTORE_HELPER_LABEL]: containerName,
    },
    Healthcheck: { Test: ['NONE'] },
    NetworkDisabled: true,
    HostConfig: {
      AutoRemove: false,
      CapAdd: [
        'DAC_OVERRIDE',
        'FOWNER',
      ],
      CapDrop: ['ALL'],
      Mounts: [{
        Type: 'volume',
        Source: volumeName,
        Target: restoreHelperTarget,
      }],
      NetworkMode: 'none',
      Privileged: false,
      ReadonlyRootfs: true,
      RestartPolicy: { Name: 'no' },
      SecurityOpt: ['no-new-privileges'],
    },
  });

  helperIds.push(helperId);

  try {
    await engine.startContainer(helperId);

    // "not-running" answers with the exit code even when the helper already finished. Outpost removes the helper itself below.
    const exitCode: Recreate_EmptyVolume_ExitCode = await engine.waitContainer(helperId, 'not-running');

    if (exitCode !== 0) {
      throw new Error(`the restore helper ${helperName} exited with code ${String(exitCode)}`);
    }
  } finally {
    try {
      await engine.removeContainer(helperId);
    } catch (error) {
      const errorMessage: Recreate_EmptyVolume_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      if (dependencies['logWarn'] !== undefined) {
        dependencies.logWarn(`Could not remove the restore helper container ${helperName}: ${errorMessage}`);
      }
    }
  }

  return;
}

/**
 * Recreate - Find Volume User.
 *
 * Checks right before a volume is emptied whether another container mounts
 * it, leaving out only the containers with the excluded ids. Returns why the
 * volume must not be emptied, or undefined when it is free.
 *
 * @param {Recreate_FindVolumeUser_VolumeName}  volumeName  - Volume name.
 * @param {Recreate_FindVolumeUser_ExcludedIds} excludedIds - Excluded ids.
 * @param {Recreate_FindVolumeUser_Engine}      engine      - Engine.
 *
 * @returns {Recreate_FindVolumeUser_Returns}
 *
 * @since 1.3.0
 */
async function findVolumeUser(volumeName: Recreate_FindVolumeUser_VolumeName, excludedIds: Recreate_FindVolumeUser_ExcludedIds, engine: Recreate_FindVolumeUser_Engine): Recreate_FindVolumeUser_Returns {
  let listed: Recreate_FindVolumeUser_Listed = [];

  try {
    listed = await engine.listContainers(true);
  } catch (error) {
    const errorMessage: Recreate_FindVolumeUser_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    return {
      reason: `Outpost could not check which containers mount volume ${volumeName} (${errorMessage})`,
      event: `Outpost could not check which containers mount it: ${errorMessage}`,
    };
  }

  const users: Recreate_FindVolumeUser_Users = listed.filter((other) => {
    if (excludedIds.includes(other['Id']) === true) {
      return false;
    }

    return (other['Mounts'] ?? []).some((mount) => mount['Type'] === 'volume' && mount['Name'] === volumeName);
  }).map((other) => (other['Names'][0] ?? other['Id']).replace('/', '')).sort();

  if (users.length === 0) {
    return undefined;
  }

  return {
    reason: `volume ${volumeName} is now also mounted by ${users.join(', ')}`,
    event: `it is now also mounted by ${users.join(', ')}`,
  };
}

/**
 * Recreate - Preserve Staging Directory.
 *
 * Leaves a note in a staging folder kept for manual recovery so the startup
 * sweep skips it. Never throws; a failed write is logged as a warning and
 * returns false. An existing note counts as written.
 *
 * @param {Recreate_PreserveStagingDirectory_Directory}    directory    - Directory.
 * @param {Recreate_PreserveStagingDirectory_Dependencies} dependencies - Dependencies.
 *
 * @returns {Recreate_PreserveStagingDirectory_Returns}
 *
 * @since 1.3.0
 */
function preserveStagingDirectory(directory: Recreate_PreserveStagingDirectory_Directory, dependencies: Recreate_PreserveStagingDirectory_Dependencies): Recreate_PreserveStagingDirectory_Returns {
  try {
    writeFileSync(join(directory, VOLUME_BACKUP_PRESERVED_MARKER), 'Outpost kept these volume snapshot archives because the rollback did not finish. Restore them by hand if needed, then delete this folder.\n', {
      flag: 'wx',
      mode: parseInt('600', 8),
    });
  } catch (error) {
    if (error instanceof Error && Reflect.get(error, 'code') === 'EEXIST') {
      return true;
    }

    const errorMessage: Recreate_PreserveStagingDirectory_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    if (dependencies['logWarn'] !== undefined) {
      dependencies.logWarn(`Could not mark volume backup staging folder ${directory} as kept for recovery, so a later restart may remove it: ${errorMessage}`);
    }

    return false;
  }

  return true;
}

/**
 * Recreate - Remove Staging Directory.
 *
 * Deletes the volume snapshot staging folder without ever throwing. A failed
 * delete only leaves files behind, so it must not turn a finished update or
 * rollback into a failure; it is logged as a warning instead.
 *
 * @param {Recreate_RemoveStagingDirectory_Directory}    directory    - Directory.
 * @param {Recreate_RemoveStagingDirectory_Dependencies} dependencies - Dependencies.
 *
 * @returns {Recreate_RemoveStagingDirectory_Returns}
 *
 * @since 1.3.0
 */
function removeStagingDirectory(directory: Recreate_RemoveStagingDirectory_Directory, dependencies: Recreate_RemoveStagingDirectory_Dependencies): Recreate_RemoveStagingDirectory_Returns {
  try {
    rmSync(directory, {
      recursive: true,
      force: true,
    });
  } catch (error) {
    const errorMessage: Recreate_RemoveStagingDirectory_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

    if (dependencies['logWarn'] !== undefined) {
      dependencies.logWarn(`Could not remove volume backup staging folder ${directory}: ${errorMessage}`);
    }
  }

  return;
}

/**
 * Recreate - First Health Answer Seconds.
 *
 * Estimates when a healthcheck counts its first result: after the start
 * period, one interval in. Docker's interval defaults to 30 seconds.
 *
 * @param {Recreate_FirstHealthAnswerSeconds_Healthcheck} healthcheck - Healthcheck.
 *
 * @returns {Recreate_FirstHealthAnswerSeconds_Returns}
 *
 * @since 1.0.4
 */
function firstHealthAnswerSeconds(healthcheck: Recreate_FirstHealthAnswerSeconds_Healthcheck): Recreate_FirstHealthAnswerSeconds_Returns {
  const interval: Recreate_FirstHealthAnswerSeconds_Interval = (
    healthcheck !== undefined
    && healthcheck['Interval'] !== undefined
    && healthcheck['Interval'] > 0
  ) ? healthcheck['Interval'] : 30_000_000_000;
  const startPeriod: Recreate_FirstHealthAnswerSeconds_StartPeriod = (healthcheck !== undefined && healthcheck['StartPeriod'] !== undefined) ? healthcheck['StartPeriod'] : 0;

  return Math.ceil((startPeriod + interval) / 1_000_000_000);
}

/**
 * Recreate - Sanitize Health Log Output.
 *
 * Strips ANSI CSI/OSC escape sequences, replaces control characters and
 * Unicode line separators with spaces, and collapses surrounding whitespace.
 *
 * @param {Recreate_SanitizeHealthLogOutput_RawOutput} rawOutput - Raw output.
 *
 * @returns {Recreate_SanitizeHealthLogOutput_Returns}
 *
 * @since 1.2.6
 */
function sanitizeHealthLogOutput(rawOutput: Recreate_SanitizeHealthLogOutput_RawOutput): Recreate_SanitizeHealthLogOutput_Returns {
  let cleaned: Recreate_SanitizeHealthLogOutput_Cleaned = '';
  let index: Recreate_SanitizeHealthLogOutput_Index = 0;
  let pendingSpace: Recreate_SanitizeHealthLogOutput_PendingSpace = false;

  while (index < rawOutput.length) {
    const code: Recreate_SanitizeHealthLogOutput_Code = rawOutput.charCodeAt(index);
    const isCsi: Recreate_SanitizeHealthLogOutput_IsCsi = (
      (
        code === 27
        && rawOutput.charCodeAt(index + 1) === 91
      )
      || code === 155
    );
    const isOsc: Recreate_SanitizeHealthLogOutput_IsOsc = (
      (
        code === 27
        && rawOutput.charCodeAt(index + 1) === 93
      )
      || code === 157
    );
    const isControlOrSpace: Recreate_SanitizeHealthLogOutput_IsControlOrSpace = (
      code <= 32
      || code === 127
      || (
        code >= 128
        && code <= 159
      )
      || code === 160
      || code === 8232
      || code === 8233
    );

    if (isCsi === true) {
      index += (code === 27) ? 2 : 1;

      while (
        index < rawOutput.length
        && rawOutput.charCodeAt(index) >= 32
        && rawOutput.charCodeAt(index) <= 63
      ) {
        index += 1;
      }

      if (
        index < rawOutput.length
        && rawOutput.charCodeAt(index) >= 64
        && rawOutput.charCodeAt(index) <= 126
      ) {
        index += 1;
      }
    } else if (isOsc === true) {
      index += (code === 27) ? 2 : 1;

      while (index < rawOutput.length) {
        const oscCode: Recreate_SanitizeHealthLogOutput_OscCode = rawOutput.charCodeAt(index);

        if (oscCode === 7 || oscCode === 156) {
          index += 1;

          break;
        }

        if (oscCode === 27 && rawOutput.charCodeAt(index + 1) === 92) {
          index += 2;

          break;
        }

        index += 1;
      }
    } else if (isControlOrSpace === true) {
      pendingSpace = cleaned.length > 0;
      index += 1;
    } else {
      if (pendingSpace === true) {
        cleaned += ' ';
        pendingSpace = false;
      }

      cleaned += rawOutput.charAt(index);
      index += 1;
    }
  }

  return cleaned;
}

/**
 * Recreate - Format Health Log Diagnostic.
 *
 * Extracts the exit code for persisted detail strings and the sanitized,
 * capped output for local rollback warnings so container output never leaks
 * into history or external notifications.
 *
 * @param {Recreate_FormatHealthLogDiagnostic_Health} health - Health.
 *
 * @returns {Recreate_FormatHealthLogDiagnostic_Returns}
 *
 * @since 1.2.6
 */
function formatHealthLogDiagnostic(health: Recreate_FormatHealthLogDiagnostic_Health): Recreate_FormatHealthLogDiagnostic_Returns {
  if (
    health === undefined
    || health === null
    || health['Log'] === undefined
    || health['Log'] === null
    || health['Log'].length === 0
  ) {
    return undefined;
  }

  const log: Recreate_FormatHealthLogDiagnostic_Log = health['Log'];
  const lastEntry: Recreate_FormatHealthLogDiagnostic_LastEntry = log[log.length - 1];

  if (lastEntry === undefined) {
    return undefined;
  }

  const exitCode: Recreate_FormatHealthLogDiagnostic_ExitCode = lastEntry['ExitCode'];
  const rawOutput: Recreate_FormatHealthLogDiagnostic_RawOutput = lastEntry['Output'];
  const normalizedOutput: Recreate_FormatHealthLogDiagnostic_NormalizedOutput = (rawOutput === undefined) ? '' : sanitizeHealthLogOutput(rawOutput);
  const cappedOutput: Recreate_FormatHealthLogDiagnostic_CappedOutput = (normalizedOutput.length > maxHealthLogOutputLength) ? `${normalizedOutput.slice(0, maxHealthLogOutputLength - 3)}...` : normalizedOutput;

  if (exitCode !== undefined && cappedOutput !== '') {
    return {
      detail: `last health check exit code ${String(exitCode)}`,
      log: `last health check exit code ${String(exitCode)}: ${cappedOutput}`,
    };
  }

  if (exitCode !== undefined) {
    return {
      detail: `last health check exit code ${String(exitCode)}`,
      log: `last health check exit code ${String(exitCode)}`,
    };
  }

  if (cappedOutput !== '') {
    return {
      log: `last health check output: ${cappedOutput}`,
    };
  }

  return undefined;
}

/**
 * Recreate - Wait Until Healthy.
 *
 * Polls a freshly started container until it is healthy, or, with no usable
 * healthcheck verdict in time, still running after the settle period.
 *
 * @param {Recreate_WaitUntilHealthy_Id}                  id                  - Id.
 * @param {Recreate_WaitUntilHealthy_InitialRestartCount} initialRestartCount - Initial restart count.
 * @param {Recreate_WaitUntilHealthy_PreviouslyUnhealthy} previouslyUnhealthy - Previously unhealthy.
 * @param {Recreate_WaitUntilHealthy_Options}             options             - Options.
 * @param {Recreate_WaitUntilHealthy_Dependencies}        dependencies        - Dependencies.
 * @param {Recreate_WaitUntilHealthy_OnHealthDiagnostic}  onHealthDiagnostic  - On health diagnostic.
 * @param {Recreate_WaitUntilHealthy_OnPoll}              onPoll              - On poll.
 *
 * @returns {Recreate_WaitUntilHealthy_Returns}
 *
 * @since 0.0.1
 */
async function waitUntilHealthy(id: Recreate_WaitUntilHealthy_Id, initialRestartCount: Recreate_WaitUntilHealthy_InitialRestartCount, previouslyUnhealthy: Recreate_WaitUntilHealthy_PreviouslyUnhealthy, options: Recreate_WaitUntilHealthy_Options, dependencies: Recreate_WaitUntilHealthy_Dependencies, onHealthDiagnostic: Recreate_WaitUntilHealthy_OnHealthDiagnostic, onPoll: Recreate_WaitUntilHealthy_OnPoll): Recreate_WaitUntilHealthy_Returns {
  const deadline: Recreate_WaitUntilHealthy_Deadline = dependencies.now().getTime() + (options['healthTimeoutSeconds'] * 1000);
  const settleDeadline: Recreate_WaitUntilHealthy_SettleDeadline = dependencies.now().getTime() + (options['settleSeconds'] * 1000);

  /**
   * Recreate - Wait Until Healthy - Poll.
   *
   * Checks the container once and schedules the next check a second
   * later until it is settled, healthy, stopped, or out of time.
   *
   * @returns {Promise<Recreate_WaitUntilHealthy_HealthNote>}
   *
   * @since 0.0.1
   */
  const poll: Recreate_WaitUntilHealthy_Poll = async () => {
    const inspected: Recreate_WaitUntilHealthy_Inspected = await dependencies['engine'].inspectContainer(id);
    const restartCount: Recreate_WaitUntilHealthy_RestartCount = inspected['RestartCount'] ?? 0;
    const healthStatus: Recreate_WaitUntilHealthy_HealthStatus = (inspected['State']['Health'] !== undefined && inspected['State']['Health'] !== null) ? inspected['State']['Health']['Status'] : undefined;

    onPoll(`Checked the new container: ${inspected['State']['Status']}, health ${healthStatus ?? 'not set'}, restart count ${String(restartCount)}`);

    if (inspected['State']['Restarting'] === true) {
      throw new Error('New container is restarting');
    }

    if (inspected['State']['Running'] === false || inspected['State']['Status'] !== 'running') {
      throw new Error(`New container is not running (${inspected['State']['Status']})`);
    }

    if (restartCount > initialRestartCount) {
      throw new Error(`New container restarted (restart count rose from ${String(initialRestartCount)} to ${String(restartCount)})`);
    }

    const firstAnswerSeconds: Recreate_WaitUntilHealthy_FirstAnswerSeconds = firstHealthAnswerSeconds(inspected['Config']['Healthcheck'] ?? undefined);

    // A healthcheck that first answers after the timeout would roll back every update, however well the container runs.
    const slowHealthcheck: Recreate_WaitUntilHealthy_SlowHealthcheck = healthStatus === 'starting' && firstAnswerSeconds > options['healthTimeoutSeconds'];

    if (healthStatus === 'unhealthy' && previouslyUnhealthy === false) {
      const healthDiagnostic: Recreate_WaitUntilHealthy_HealthDiagnostic = formatHealthLogDiagnostic(inspected['State']['Health']);

      if (healthDiagnostic !== undefined) {
        if (healthDiagnostic['log'] !== undefined) {
          onHealthDiagnostic(healthDiagnostic['log']);
        }

        if (healthDiagnostic['detail'] !== undefined) {
          throw new Error(`New container is unhealthy (${healthDiagnostic['detail']})`);
        }
      }

      throw new Error('New container is unhealthy');
    }

    if (healthStatus === 'healthy' || healthStatus === undefined) {
      if (healthStatus === 'healthy' || dependencies.now().getTime() >= settleDeadline) {
        return '';
      }
    } else if (
      (
        previouslyUnhealthy === true
        || slowHealthcheck === true
      )
      && dependencies.now().getTime() >= settleDeadline
    ) {
      return (previouslyUnhealthy === true) ? ` (kept while ${healthStatus}, since the previous container was already unhealthy)` : ` (kept while starting, since its healthcheck first answers about ${String(firstAnswerSeconds)}s after start, past the ${String(options['healthTimeoutSeconds'])}s health timeout)`;
    }

    if (dependencies.now().getTime() >= deadline) {
      const timeoutDiagnostic: Recreate_WaitUntilHealthy_TimeoutDiagnostic = formatHealthLogDiagnostic(inspected['State']['Health']);

      if (timeoutDiagnostic !== undefined) {
        if (timeoutDiagnostic['log'] !== undefined) {
          onHealthDiagnostic(timeoutDiagnostic['log']);
        }

        if (timeoutDiagnostic['detail'] !== undefined) {
          throw new Error(`New container did not become healthy within ${String(options['healthTimeoutSeconds'])}s (${timeoutDiagnostic['detail']})`);
        }
      }

      throw new Error(`New container did not become healthy within ${String(options['healthTimeoutSeconds'])}s`);
    }

    await dependencies.sleep(1000);

    return poll();
  };

  return poll();
}
