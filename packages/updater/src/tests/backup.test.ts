import {
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  utimesSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  BACKUP_VOLUMES_LABEL,
  backupFolderKey,
  DEFAULT_VOLUME_BACKUP_MAX_MIB,
  describeBackupVolumeMounts,
  FAILED_UPDATE_RETENTION,
  formatByteSize,
  freeSpaceNeeded,
  parseBackupVolumesLabel,
  pruneFailedUpdateCaptures,
  readFreeDiskBytes,
  removeOrphanedVolumeBackups,
  validateBackupVolumes,
  VOLUME_BACKUP_MAX_MIB_CEILING,
} from '../backup.js';

import type {
  Tests_Backup_DescribeBackupVolumeMounts_MarksEligibleVolumesExplainsIneligibleMountsAndLocksLabelPaths_Mounts,
  Tests_Backup_FsActualRmSync,
  Tests_Backup_FsMocks,
  Tests_Backup_FsModule,
  Tests_Backup_Mounts,
  Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_Removed,
  Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_TempDirectory,
  Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_Warnings,
  Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_Removed,
  Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_TempDirectory,
  Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_Warnings,
  Tests_Backup_PruneFailedUpdateCaptures_LogsAWarningInsteadOfThrowingWhenAFolderCannotBeRemovedOrTheDirectoryCannotBeRead_TempDirectory,
  Tests_Backup_PruneFailedUpdateCaptures_LogsAWarningInsteadOfThrowingWhenAFolderCannotBeRemovedOrTheDirectoryCannotBeRead_Warnings,
  Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_Existing,
  Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_Missing,
  Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_TempDirectory,
  Tests_Backup_RemoveOrphanedVolumeBackups_DoesNothingWhenTheStagingDirectoryIsNotSetOrDoesNotExistYet_TempDirectory,
  Tests_Backup_RemoveOrphanedVolumeBackups_DoesNothingWhenTheStagingDirectoryIsNotSetOrDoesNotExistYet_Warnings,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Infos,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Now,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Old,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Options,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Removed,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_TempDirectory,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Warnings,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningInsteadOfThrowingWhenTheStagingDirectoryCannotBeRead_TempDirectory,
  Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningInsteadOfThrowingWhenTheStagingDirectoryCannotBeRead_Warnings,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Infos,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Now,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Old,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Options,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Removed,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_TempDirectory,
  Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Warnings,
} from '../types/tests/backup.test.d.ts';

/**
 * Backup - Fs Mocks.
 *
 * Lets a test make one staging-folder removal throw while every other
 * file-system call, including test cleanup, uses the real module.
 *
 * @since 1.3.0
 */
const fsMocks: Tests_Backup_FsMocks = vi.hoisted(() => ({
  rmSyncError: undefined,
}));

vi.mock('node:fs', async (importOriginal) => {
  const actual: Tests_Backup_FsModule = await importOriginal<Tests_Backup_FsModule>();
  const actualRmSync: Tests_Backup_FsActualRmSync = actual['rmSync'];

  return {
    ...actual,
    rmSync: vi.fn<Tests_Backup_FsModule['rmSync']>((path, options) => {
      if (
        fsMocks['rmSyncError'] !== undefined
        && (
          String(path).includes('outpost-volbackup-locked-') === true
          || String(path).includes('outpost-failedupdate-locked-') === true
        )
      ) {
        throw fsMocks['rmSyncError'];
      }

      actualRmSync(path, options);

      return;
    }),
  };
});

/**
 * Backup - Mounts.
 *
 * Sample container mounts covering named, anonymous, and unnamed volumes,
 * bind, tmpfs, and npipe mounts, a read-only mount, and a nested mount.
 *
 * @since 1.3.0
 */
const mounts: Tests_Backup_Mounts = [
  {
    Type: 'volume',
    Name: 'app-config',
    Destination: '/config',
    RW: true,
  },
  {
    Type: 'bind',
    Source: '/srv/app/data',
    Destination: '/var/lib/app/data',
  },
  {
    Type: 'bind',
    Source: '/etc/localtime',
    Destination: '/etc/localtime',
    RW: false,
  },
  {
    Type: 'volume',
    Name: '3f0c9a1d5e7b',
    Destination: '/var/lib/postgresql/data',
    RW: true,
  },
  {
    Type: 'tmpfs',
    Destination: '/run/cache',
    RW: true,
  },
  {
    Type: 'npipe',
    Source: '\\\\.\\pipe\\plugins',
    Destination: '/plugins',
    RW: true,
  },
  {
    Type: 'volume',
    Destination: '/unnamed',
    RW: true,
  },
  {
    Type: 'volume',
    Name: 'app-seed',
    Destination: '/seed',
    RW: false,
  },
  {
    Type: 'volume',
    Name: 'app-srv',
    Destination: '/srv',
    RW: true,
  },
  {
    Type: 'bind',
    Source: '/mnt/media',
    Destination: '/srv/media',
    RW: true,
  },
];

/**
 * Backup - Parse Backup Volumes Label.
 *
 * Verifies how comma-separated mount paths are parsed for display and
 * pre-update validation.
 *
 * @since 1.3.0
 */
describe('parseBackupVolumesLabel', () => {
  it('returns normalized paths from comma-separated values', () => {
    expect(BACKUP_VOLUMES_LABEL).toBe('io.cbnventures.outpost.backup-volumes');

    expect(DEFAULT_VOLUME_BACKUP_MAX_MIB).toBe(512);

    expect(parseBackupVolumesLabel(undefined)).toStrictEqual([]);

    expect(parseBackupVolumesLabel('   ')).toStrictEqual([]);

    expect(parseBackupVolumesLabel('/config, /var/lib/app/data/')).toStrictEqual([
      '/config',
      '/var/lib/app/data',
    ]);

    return;
  });

  return;
});

/**
 * Backup - Validate Backup Volumes.
 *
 * Checks strict path validation against container mounts before Outpost
 * stops or recreates a container.
 *
 * @since 1.3.0
 */
describe('validateBackupVolumes', () => {
  it('accepts writable named and anonymous docker volumes and deduplicates repeats', () => {
    expect(validateBackupVolumes(undefined, mounts, 'app')).toStrictEqual({
      paths: [],
      error: undefined,
    });

    expect(validateBackupVolumes('/config, /var/lib/postgresql/data/, /config', mounts, 'app')).toStrictEqual({
      paths: [
        '/config',
        '/var/lib/postgresql/data',
      ],
      error: undefined,
    });

    return;
  });

  it('rejects host folders, tmpfs, and other non-volume mounts with the path and mount type', () => {
    expect(validateBackupVolumes('/var/lib/app/data', mounts, 'app')['error']).toBe('Invalid io.cbnventures.outpost.backup-volumes path "/var/lib/app/data" on app: it is a bind mount (a host folder), and only Docker volumes can be backed up. Host folders are never backed up');

    expect(validateBackupVolumes('/config,/run/cache', mounts, 'app')['error']).toBe('Invalid io.cbnventures.outpost.backup-volumes path "/run/cache" on app: it is a tmpfs mount, and only Docker volumes can be backed up. Host folders are never backed up');

    expect(validateBackupVolumes('/plugins', mounts, 'app')['error']).toBe('Invalid io.cbnventures.outpost.backup-volumes path "/plugins" on app: it is a npipe mount, and only Docker volumes can be backed up. Host folders are never backed up');

    return;
  });

  it('rejects a volume without a name and a volume with another mount inside it', () => {
    expect(validateBackupVolumes('/unnamed', mounts, 'app')['error']).toBe('Invalid io.cbnventures.outpost.backup-volumes path "/unnamed" on app: Docker did not report the volume\'s name, so Outpost cannot restore it');

    expect(validateBackupVolumes('/srv', mounts, 'app')['error']).toBe('Invalid io.cbnventures.outpost.backup-volumes path "/srv" on app: another mount (bind at /srv/media) sits inside this volume. Snapshots would copy it too, so Outpost does not back up a volume with anything mounted inside it');

    return;
  });

  it('combines label paths with paths chosen on the dashboard and names the setting in errors', () => {
    expect(validateBackupVolumes('/config', mounts, 'app', [
      '/var/lib/postgresql/data/',
      '/config',
    ])).toStrictEqual({
      paths: [
        '/config',
        '/var/lib/postgresql/data',
      ],
      error: undefined,
    });

    expect(validateBackupVolumes(undefined, mounts, 'app', ['/config'])).toStrictEqual({
      paths: ['/config'],
      error: undefined,
    });

    expect(validateBackupVolumes('/config', mounts, 'app', ['/var/lib/app/data'])['error']).toBe('Invalid Backup volumes setting path "/var/lib/app/data" on app: it is a bind mount (a host folder), and only Docker volumes can be backed up. Host folders are never backed up');

    expect(validateBackupVolumes(undefined, mounts, 'app', ['/missing'])['error']).toBe('Backup volume /missing was chosen on the Containers page but is no longer mounted on app. Clear it under Backup volumes on the Containers page');

    return;
  });

  it('rejects relative, root, traversal, empty, read-only, and unmounted paths', () => {
    expect(validateBackupVolumes('config', mounts, 'app')['error']).toContain('absolute POSIX path');

    expect(validateBackupVolumes('/', mounts, 'app')['error']).toContain('cannot be the container root');

    expect(validateBackupVolumes('/config/../etc', mounts, 'app')['error']).toContain('path traversal');

    expect(validateBackupVolumes('/config,', mounts, 'app')['error']).toContain('empty path');

    expect(validateBackupVolumes('/seed', mounts, 'app')['error']).toContain('read-only');

    expect(validateBackupVolumes('/missing', mounts, 'app')['error']).toContain('not mounted');

    return;
  });

  return;
});

/**
 * Backup - Describe Backup Volume Mounts.
 *
 * Checks the per-mount list the Containers page shows: which mounts can be
 * backed up, which can't and why, and which the label or the setting chose.
 *
 * @since 1.3.0
 */
describe('describeBackupVolumeMounts', () => {
  it('marks eligible volumes, explains ineligible mounts, and locks label paths', () => {
    const describeMounts: Tests_Backup_DescribeBackupVolumeMounts_MarksEligibleVolumesExplainsIneligibleMountsAndLocksLabelPaths_Mounts = [
      {
        Type: 'volume',
        Name: 'app-config',
        Destination: '/config',
        RW: true,
      },
      {
        Type: 'volume',
        Name: 'app-data',
        Destination: '/data/',
        RW: true,
      },
      {
        Type: 'bind',
        Source: '/mnt/media',
        Destination: '/media',
        RW: true,
      },
      {
        Type: 'volume',
        Name: 'app-seed',
        Destination: '/seed',
        RW: false,
      },
      {
        Type: 'volume',
        Name: 'shared-cache',
        Destination: '/cache',
        RW: true,
      },
      {
        Type: 'volume',
        Name: 'outpost-config',
        Destination: '/outpost',
        RW: true,
      },
      {
        Type: 'tmpfs',
        Destination: '/run/cache',
        RW: true,
      },
      {
        Type: 'volume',
        Destination: '/anonymous',
        RW: true,
      },
      {
        Type: 'volume',
        Name: 'app-srv',
        Destination: '/srv',
        RW: true,
      },
      {
        Type: 'bind',
        Source: '/mnt/srv-media',
        Destination: '/srv/media',
        RW: true,
      },
    ];

    expect(describeBackupVolumeMounts({
      containerId: 'app-id',
      mounts: describeMounts,
      labelValue: '/data',
      settingPaths: [
        '/config',
        '/cache',
      ],
      allContainers: [
        {
          Id: 'app-id',
          Names: ['/app'],
          Image: 'app:1',
          ImageID: 'sha256:app',
          State: 'running',
          Mounts: [{
            Type: 'volume',
            Name: 'shared-cache',
            Destination: '/cache',
          }],
        },
        {
          Id: 'worker-id',
          Names: ['/worker'],
          Image: 'worker:1',
          ImageID: 'sha256:worker',
          State: 'exited',
          Mounts: [{
            Type: 'volume',
            Name: 'shared-cache',
            Destination: '/var/cache',
          }],
        },
      ],
      outpostDataVolumes: ['outpost-config'],
    })).toStrictEqual([
      {
        path: '/anonymous',
        volumeName: undefined,
        eligible: false,
        reason: 'Docker didn\'t report this volume\'s name',
        source: undefined,
        selected: false,
      },
      {
        path: '/cache',
        volumeName: 'shared-cache',
        eligible: false,
        reason: 'Also used by worker',
        source: 'setting',
        selected: true,
      },
      {
        path: '/config',
        volumeName: 'app-config',
        eligible: true,
        reason: undefined,
        source: 'setting',
        selected: true,
      },
      {
        path: '/data',
        volumeName: 'app-data',
        eligible: true,
        reason: undefined,
        source: 'label',
        selected: true,
      },
      {
        path: '/media',
        volumeName: undefined,
        eligible: false,
        reason: 'Host folder, never backed up',
        source: undefined,
        selected: false,
      },
      {
        path: '/outpost',
        volumeName: 'outpost-config',
        eligible: false,
        reason: 'Holds Outpost\'s own data',
        source: undefined,
        selected: false,
      },
      {
        path: '/run/cache',
        volumeName: undefined,
        eligible: false,
        reason: 'Temporary (tmpfs) mount, not a Docker volume',
        source: undefined,
        selected: false,
      },
      {
        path: '/seed',
        volumeName: 'app-seed',
        eligible: false,
        reason: 'Read-only',
        source: undefined,
        selected: false,
      },
      {
        path: '/srv',
        volumeName: 'app-srv',
        eligible: false,
        reason: 'Another mount sits inside it',
        source: undefined,
        selected: false,
      },
      {
        path: '/srv/media',
        volumeName: undefined,
        eligible: false,
        reason: 'Host folder, never backed up',
        source: undefined,
        selected: false,
      },
    ]);

    return;
  });

  it('lists a saved path that is no longer mounted so it can be cleared', () => {
    expect(describeBackupVolumeMounts({
      containerId: 'app-id',
      mounts: [{
        Type: 'volume',
        Name: 'app-config',
        Destination: '/config',
        RW: true,
      }],
      labelValue: undefined,
      settingPaths: [
        '/config',
        '/old-data/',
      ],
      allContainers: [],
      outpostDataVolumes: [],
    })).toStrictEqual([
      {
        path: '/config',
        volumeName: 'app-config',
        eligible: true,
        reason: undefined,
        source: 'setting',
        selected: true,
      },
      {
        path: '/old-data',
        volumeName: undefined,
        eligible: false,
        reason: 'No longer mounted',
        source: 'setting',
        selected: true,
      },
    ]);

    return;
  });

  it('lists a label path the container does not mount so the update stays blocked', () => {
    expect(describeBackupVolumeMounts({
      containerId: 'app-id',
      mounts: [{
        Type: 'volume',
        Name: 'app-config',
        Destination: '/config',
        RW: true,
      }],
      labelValue: '/config,/x/,/old-data',
      settingPaths: ['/old-data'],
      allContainers: [],
      outpostDataVolumes: [],
    })).toStrictEqual([
      {
        path: '/config',
        volumeName: 'app-config',
        eligible: true,
        reason: undefined,
        source: 'label',
        selected: true,
      },
      {
        path: '/old-data',
        volumeName: undefined,
        eligible: false,
        reason: 'Not mounted',
        source: 'label',
        selected: true,
      },
      {
        path: '/x',
        volumeName: undefined,
        eligible: false,
        reason: 'Not mounted',
        source: 'label',
        selected: true,
      },
    ]);

    return;
  });

  it('names other mount types in plain words', () => {
    expect(describeBackupVolumeMounts({
      containerId: 'app-id',
      mounts: [
        {
          Type: 'image',
          Destination: '/models',
          RW: false,
        },
        {
          Type: 'npipe',
          Destination: '/pipe',
          RW: true,
        },
      ],
      labelValue: undefined,
      settingPaths: [],
      allContainers: [],
      outpostDataVolumes: [],
    }).map((described) => described['reason'])).toStrictEqual([
      'Image mount, not a Docker volume',
      'Named pipe (npipe) mount, not a Docker volume',
    ]);

    return;
  });

  return;
});

/**
 * Backup - Remove Orphaned Volume Backups.
 *
 * Checks the startup sweep that deletes staging folders an interrupted
 * update left behind, while sparing folders an update may still be using.
 *
 * @since 1.3.0
 */
describe('removeOrphanedVolumeBackups', () => {
  it('removes old staging folders, keeps recent, preserved, failed-update, and unrelated entries, and logs each removal', () => {
    const tempDirectory: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-orphans-'));
    const now: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Now = new Date('2026-10-24T12:00:00.000Z');
    const old: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Old = new Date('2026-10-24T10:00:00.000Z');
    const infos: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Infos = [];
    const warnings: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Warnings = [];
    const options: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Options = {
      volumeBackupDirectory: tempDirectory,
      stopTimeoutSeconds: 30,
      healthTimeoutSeconds: 900,
      settleSeconds: 10,
    };

    try {
      mkdirSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-old111'));
      writeFileSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-old111', 'volume-0.tar'), 'tar-bytes');
      utimesSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-old111'), old, old);

      mkdirSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-new222'));
      utimesSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-new222'), now, now);

      mkdirSync(join(tempDirectory, 'keep-me'));
      utimesSync(join(tempDirectory, 'keep-me'), old, old);

      mkdirSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-kept333'));
      writeFileSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-kept333', 'PRESERVED.txt'), 'kept for manual recovery');
      utimesSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-kept333'), old, old);

      writeFileSync(join(tempDirectory, 'outpost-volbackup-not-a-folder'), 'file');
      utimesSync(join(tempDirectory, 'outpost-volbackup-not-a-folder'), old, old);

      mkdirSync(join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T100000Z'), { recursive: true });
      utimesSync(join(tempDirectory, 'failed-updates', 'outpost-failedupdate-web-4b5e57f6-20261024T100000Z'), old, old);
      utimesSync(join(tempDirectory, 'failed-updates'), old, old);

      mkdirSync(join(tempDirectory, 'outpost-failedupdate-web-4b5e57f6-20261024T090000Z'));
      utimesSync(join(tempDirectory, 'outpost-failedupdate-web-4b5e57f6-20261024T090000Z'), old, old);

      const removed: Tests_Backup_RemoveOrphanedVolumeBackups_RemovesOldStagingFoldersKeepsRecentPreservedFailedUpdateAndUnrelatedEntriesAndLogsEachRemoval_Removed = removeOrphanedVolumeBackups(options, {
        now: () => now,
        logInfo: (message) => {
          infos.push(message);

          return;
        },
        logWarn: (message) => {
          warnings.push(message);

          return;
        },
      });

      expect(removed).toStrictEqual([join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-old111')]);

      expect(readdirSync(tempDirectory).sort()).toStrictEqual([
        'failed-updates',
        'keep-me',
        'outpost-failedupdate-web-4b5e57f6-20261024T090000Z',
        'outpost-volbackup-not-a-folder',
        'outpost-volbackup-web-4b5e57f6-kept333',
        'outpost-volbackup-web-4b5e57f6-new222',
      ]);

      expect(infos).toStrictEqual([`Removed leftover volume backup staging folder ${join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-old111')} from an interrupted update`]);

      expect(warnings).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('logs a warning and keeps going when a staging folder cannot be removed', () => {
    const tempDirectory: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-orphans-locked-'));
    const now: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Now = new Date('2026-10-24T12:00:00.000Z');
    const old: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Old = new Date('2026-10-24T10:00:00.000Z');
    const infos: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Infos = [];
    const warnings: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Warnings = [];
    const options: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Options = {
      volumeBackupDirectory: tempDirectory,
      stopTimeoutSeconds: 30,
      healthTimeoutSeconds: 900,
      settleSeconds: 10,
    };

    try {
      mkdirSync(join(tempDirectory, 'outpost-volbackup-locked-14493f5f-aaa'));
      utimesSync(join(tempDirectory, 'outpost-volbackup-locked-14493f5f-aaa'), old, old);

      mkdirSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-bbb'));
      utimesSync(join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-bbb'), old, old);

      Reflect.set(fsMocks, 'rmSyncError', new Error('EBUSY: resource busy or locked'));

      const removed: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningAndKeepsGoingWhenAStagingFolderCannotBeRemoved_Removed = removeOrphanedVolumeBackups(options, {
        now: () => now,
        logInfo: (message) => {
          infos.push(message);

          return;
        },
        logWarn: (message) => {
          warnings.push(message);

          return;
        },
      });

      expect(removed).toStrictEqual([join(tempDirectory, 'outpost-volbackup-web-4b5e57f6-bbb')]);

      expect(infos).toHaveLength(1);

      expect(warnings).toStrictEqual([`Could not remove leftover volume backup staging folder ${join(tempDirectory, 'outpost-volbackup-locked-14493f5f-aaa')}: EBUSY: resource busy or locked`]);
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('does nothing when the staging directory is not set or does not exist yet', () => {
    const tempDirectory: Tests_Backup_RemoveOrphanedVolumeBackups_DoesNothingWhenTheStagingDirectoryIsNotSetOrDoesNotExistYet_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-orphans-missing-'));
    const warnings: Tests_Backup_RemoveOrphanedVolumeBackups_DoesNothingWhenTheStagingDirectoryIsNotSetOrDoesNotExistYet_Warnings = [];

    try {
      expect(removeOrphanedVolumeBackups({
        stopTimeoutSeconds: 30,
        healthTimeoutSeconds: 900,
        settleSeconds: 10,
      }, {
        now: () => new Date(),
        logInfo: () => undefined,
        logWarn: (message) => {
          warnings.push(message);

          return;
        },
      })).toStrictEqual([]);

      expect(removeOrphanedVolumeBackups({
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        stopTimeoutSeconds: 30,
        healthTimeoutSeconds: 900,
        settleSeconds: 10,
      }, {
        now: () => new Date(),
        logInfo: () => undefined,
        logWarn: (message) => {
          warnings.push(message);

          return;
        },
      })).toStrictEqual([]);

      expect(warnings).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('logs a warning instead of throwing when the staging directory cannot be read', () => {
    const tempDirectory: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningInsteadOfThrowingWhenTheStagingDirectoryCannotBeRead_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-orphans-unreadable-'));
    const warnings: Tests_Backup_RemoveOrphanedVolumeBackups_LogsAWarningInsteadOfThrowingWhenTheStagingDirectoryCannotBeRead_Warnings = [];

    try {
      writeFileSync(join(tempDirectory, 'volume-backups'), 'not a folder');

      expect(removeOrphanedVolumeBackups({
        volumeBackupDirectory: join(tempDirectory, 'volume-backups'),
        stopTimeoutSeconds: 30,
        healthTimeoutSeconds: 900,
        settleSeconds: 10,
      }, {
        now: () => new Date(),
        logInfo: () => undefined,
        logWarn: (message) => {
          warnings.push(message);

          return;
        },
      })).toStrictEqual([]);

      expect(warnings).toHaveLength(1);

      expect(warnings[0]).toContain(`Could not check ${join(tempDirectory, 'volume-backups')} for leftover volume backup staging folders: ENOTDIR`);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});

/**
 * Backup - Folder Key.
 *
 * Checks that folder names keep the readable part of the container name and
 * a short hash of the real name, so names that differ only in punctuation
 * never share folders.
 *
 * @since 1.3.0
 */
describe('backupFolderKey', () => {
  it('adds a short hash of the real container name to its safe name', () => {
    expect(backupFolderKey('web')).toBe('web-4b5e57f6');

    expect(backupFolderKey('app.v2')).toBe('app_v2-a5c55145');

    expect(backupFolderKey('app_v2')).toBe('app_v2-feb5fe24');

    return;
  });

  return;
});

/**
 * Backup - Prune Failed Update Captures.
 *
 * Checks that only the newest failed-update folders of one container are
 * kept, and that other containers' folders and unrelated entries stay.
 *
 * @since 1.3.0
 */
describe('pruneFailedUpdateCaptures', () => {
  it('keeps the newest folders of one container and leaves other containers and unrelated entries alone', () => {
    const tempDirectory: Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-failed-prune-'));
    const warnings: Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_Warnings = [];

    try {
      for (const folder of [
        'outpost-failedupdate-web-4b5e57f6-20261020T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261021T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261022T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261023T000000Z',
        'outpost-failedupdate-web-2-612f7a0e-20261019T000000Z',
        'outpost-failedupdate-web-4b5e57f6-notes',
        'keep-me',
      ]) {
        mkdirSync(join(tempDirectory, folder));
      }

      writeFileSync(join(tempDirectory, 'outpost-failedupdate-web-4b5e57f6-20261018T000000Z'), 'not a folder');

      const removed: Tests_Backup_PruneFailedUpdateCaptures_KeepsTheNewestFoldersOfOneContainerAndLeavesOtherContainersAndUnrelatedEntriesAlone_Removed = pruneFailedUpdateCaptures(tempDirectory, 'web', FAILED_UPDATE_RETENTION, (message) => {
        warnings.push(message);

        return;
      });

      expect(FAILED_UPDATE_RETENTION).toBe(3);

      expect(removed).toStrictEqual([join(tempDirectory, 'outpost-failedupdate-web-4b5e57f6-20261020T000000Z')]);

      expect(readdirSync(tempDirectory).sort()).toStrictEqual([
        'keep-me',
        'outpost-failedupdate-web-2-612f7a0e-20261019T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261018T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261021T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261022T000000Z',
        'outpost-failedupdate-web-4b5e57f6-20261023T000000Z',
        'outpost-failedupdate-web-4b5e57f6-notes',
      ]);

      expect(warnings).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('leaves the folders of another container whose name differs only in punctuation', () => {
    const tempDirectory: Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-failed-prune-similar-'));
    const warnings: Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_Warnings = [];

    try {
      for (const folder of [
        'outpost-failedupdate-app_v2-a5c55145-20261021T000000Z',
        'outpost-failedupdate-app_v2-a5c55145-20261022T000000Z',
        'outpost-failedupdate-app_v2-feb5fe24-20261018T000000Z',
        'outpost-failedupdate-app_v2-feb5fe24-20261019T000000Z',
        'outpost-failedupdate-app_v2-feb5fe24-20261020T000000Z',
      ]) {
        mkdirSync(join(tempDirectory, folder));
      }

      const removed: Tests_Backup_PruneFailedUpdateCaptures_LeavesTheFoldersOfAnotherContainerWhoseNameDiffersOnlyInPunctuation_Removed = pruneFailedUpdateCaptures(tempDirectory, 'app.v2', 1, (message) => {
        warnings.push(message);

        return;
      });

      expect(removed).toStrictEqual([join(tempDirectory, 'outpost-failedupdate-app_v2-a5c55145-20261021T000000Z')]);

      expect(readdirSync(tempDirectory).sort()).toStrictEqual([
        'outpost-failedupdate-app_v2-a5c55145-20261022T000000Z',
        'outpost-failedupdate-app_v2-feb5fe24-20261018T000000Z',
        'outpost-failedupdate-app_v2-feb5fe24-20261019T000000Z',
        'outpost-failedupdate-app_v2-feb5fe24-20261020T000000Z',
      ]);

      expect(warnings).toStrictEqual([]);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('logs a warning instead of throwing when a folder cannot be removed or the directory cannot be read', () => {
    const tempDirectory: Tests_Backup_PruneFailedUpdateCaptures_LogsAWarningInsteadOfThrowingWhenAFolderCannotBeRemovedOrTheDirectoryCannotBeRead_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-failed-prune-locked-'));
    const warnings: Tests_Backup_PruneFailedUpdateCaptures_LogsAWarningInsteadOfThrowingWhenAFolderCannotBeRemovedOrTheDirectoryCannotBeRead_Warnings = [];

    try {
      mkdirSync(join(tempDirectory, 'outpost-failedupdate-locked-14493f5f-20261020T000000Z'));
      mkdirSync(join(tempDirectory, 'outpost-failedupdate-locked-14493f5f-20261021T000000Z'));

      Reflect.set(fsMocks, 'rmSyncError', new Error('EBUSY: resource busy or locked'));

      expect(pruneFailedUpdateCaptures(tempDirectory, 'locked', 1, (message) => {
        warnings.push(message);

        return;
      })).toStrictEqual([]);

      expect(warnings).toStrictEqual([`Could not remove old failed-update folder ${join(tempDirectory, 'outpost-failedupdate-locked-14493f5f-20261020T000000Z')}: EBUSY: resource busy or locked`]);

      expect(pruneFailedUpdateCaptures(join(tempDirectory, 'missing'), 'web', 3, (message) => {
        warnings.push(message);

        return;
      })).toStrictEqual([]);

      expect(warnings).toHaveLength(2);

      expect(warnings[1]).toContain(`Could not check ${join(tempDirectory, 'missing')} for old failed-update folders: ENOENT`);
    } finally {
      Reflect.set(fsMocks, 'rmSyncError', undefined);

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});

describe('freeSpaceNeeded', () => {
  it('adds 10% or 1 GiB to the limit, whichever is larger', () => {
    expect(freeSpaceNeeded(512 * 1024 * 1024)).toBe((512 + 1024) * 1024 * 1024);

    expect(freeSpaceNeeded(20 * 1024 * 1024 * 1024)).toBe(22 * 1024 * 1024 * 1024);

    expect(freeSpaceNeeded(VOLUME_BACKUP_MAX_MIB_CEILING * 1024 * 1024)).toBe(Math.ceil(VOLUME_BACKUP_MAX_MIB_CEILING * 1024 * 1024 * 1.1));

    return;
  });

  return;
});

describe('formatByteSize', () => {
  it('writes sizes in bytes, KiB, MiB, GiB, or TiB', () => {
    expect(formatByteSize(0)).toBe('0 bytes');

    expect(formatByteSize(1023)).toBe('1023 bytes');

    expect(formatByteSize(1536)).toBe('1.5 KiB');

    expect(formatByteSize(800 * 1024 * 1024)).toBe('800.0 MiB');

    expect(formatByteSize((512 + 1024) * 1024 * 1024)).toBe('1.5 GiB');

    expect(formatByteSize(1.1 * 1024 * 1024 * 1024 * 1024)).toBe('1.1 TiB');

    return;
  });

  return;
});

describe('readFreeDiskBytes', () => {
  it('reads the free space of the nearest folder that exists', () => {
    const tempDirectory: Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-free-space-'));

    try {
      const existing: Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_Existing = readFreeDiskBytes(tempDirectory);
      const missing: Tests_Backup_ReadFreeDiskBytes_ReadsTheFreeSpaceOfTheNearestFolderThatExists_Missing = readFreeDiskBytes(join(tempDirectory, 'failed-updates', 'not-yet'));

      expect(Number.isSafeInteger(existing)).toBe(true);

      expect(existing).toBeGreaterThan(0);

      // Other programs can write to the same disk between the two reads.
      expect(Math.abs(existing - missing)).toBeLessThan(1024 * 1024 * 1024);
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  return;
});
