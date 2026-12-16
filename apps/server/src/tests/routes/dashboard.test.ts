import {
  describe,
  expect,
  it,
} from 'vitest';

import { loadConfig } from '../../config.js';
import { buildContainerRows, buildSettings } from '../../routes/dashboard.js';

import type {
  Tests_Routes_Dashboard_BuildContainerRows_BuildsARowForAContainerNamedLikeABuiltInObjectProperty_Rows,
  Tests_Routes_Dashboard_BuildContainerRows_CombinesLabelAndDashboardBackupVolumesByContainerNameAndExplainsEachMount_RecreatedId,
  Tests_Routes_Dashboard_BuildContainerRows_CombinesLabelAndDashboardBackupVolumesByContainerNameAndExplainsEachMount_Rows,
  Tests_Routes_Dashboard_BuildContainerRows_ManagesOutpostItselfAndExplainsAutomaticRemoval_Containers,
  Tests_Routes_Dashboard_BuildContainerRows_ManagesOutpostItselfAndExplainsAutomaticRemoval_Rows,
  Tests_Routes_Dashboard_BuildContainerRows_MarksManagedAndExcludedContainers_Rows,
  Tests_Routes_Dashboard_BuildContainerRows_SurfacesDatabaseAutoProtectionAndBackupVolumesOnRows_Rows,
  Tests_Routes_Dashboard_BuildSettings_KeepsRuntimeAndSystemConfigSeparate_Settings,
  Tests_Routes_Dashboard_BuildSettings_KeepsRuntimeAndSystemConfigSeparate_TimeZone,
} from '../../types/tests/routes/dashboard.test.d.ts';

/**
 * Tests - Routes - Dashboard - Build Container Rows.
 *
 * Checks the managed flag, the explanatory note, and that the last
 * report's result is attached to the right container.
 *
 * @since 0.0.1
 */
describe('buildContainerRows', () => {
  it('marks managed and excluded containers', () => {
    const rows: Tests_Routes_Dashboard_BuildContainerRows_MarksManagedAndExcludedContainers_Rows = buildContainerRows([
      {
        Id: 'aaaaaaaaaaaa1111',
        Names: ['/web'],
        Image: 'nginx:1',
        ImageID: 'sha256:1',
        Labels: {},
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        State: 'running',
      },
      {
        Id: 'bbbbbbbbbbbb2222',
        Names: ['/db'],
        Image: 'postgres:17',
        ImageID: 'sha256:2',
        Labels: { 'io.cbnventures.outpost.enable': 'false' },
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        State: 'running',
      },
      {
        Id: 'cccccccccccc3333',
        Names: ['/pinned'],
        Image: 'redis:7',
        ImageID: 'sha256:3',
        Labels: {},
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        State: 'running',
      },
      {
        Id: 'dddddddddddd4444',
        Names: ['/shared'],
        Image: 'example/shared:1',
        ImageID: 'sha256:4',
        Labels: {},
        HostConfig: {
          NetworkMode: 'container:outside',
          AutoRemove: false,
        },
        State: 'running',
      },
    ], {
      labelMode: 'opt-out',
      selfId: undefined,
      monitorOnly: false,
    }, [
      {
        action: 'check',
        startedAt: '2026-10-24T05:00:00.000Z',
        finishedAt: '2026-10-24T05:00:05.000Z',
        results: [{
          container: 'db',
          image: 'postgres:17',
          status: 'up-to-date',
          detail: 'sha256:db',
        }],
        trigger: 'schedule',
      },
      {
        startedAt: '2026-10-24T04:00:00.000Z',
        finishedAt: '2026-10-24T04:00:05.000Z',
        results: [{
          container: 'web',
          image: 'nginx:1',
          status: 'updated',
          detail: 'Recreated with nginx:1',
        }],
      },
    ], [
      {
        Id: 'aaaaaaaaaaaa1111',
        Name: '/web',
        Image: 'sha256:1',
        Config: { Image: 'nginx:1' },
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        NetworkSettings: { Networks: { bridge: {} } },
        Mounts: [],
        State: {
          Running: true,
          Status: 'running',
        },
      },
      {
        Id: 'bbbbbbbbbbbb2222',
        Name: '/db',
        Image: 'sha256:2',
        Config: { Image: 'postgres:17' },
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        NetworkSettings: { Networks: { bridge: {} } },
        Mounts: [],
        State: {
          Running: true,
          Status: 'running',
        },
      },
      {
        Id: 'cccccccccccc3333',
        Name: '/pinned',
        Image: 'sha256:3',
        Config: { Image: 'redis@sha256:abc' },
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        NetworkSettings: { Networks: { bridge: {} } },
        Mounts: [],
        State: {
          Running: true,
          Status: 'running',
        },
      },
      {
        Id: 'dddddddddddd4444',
        Name: '/shared',
        Image: 'sha256:4',
        Config: { Image: 'example/shared:1' },
        HostConfig: {
          NetworkMode: 'container:outside',
          AutoRemove: false,
        },
        NetworkSettings: { Networks: {} },
        Mounts: [],
        State: {
          Running: true,
          Status: 'running',
        },
      },
    ]);

    expect(rows.map((row) => [
      row['name'],
      row['managed'],
      row['note'],
      row['lastAction'],
      row['lastStatus'],
      row['lastCheckedAt'],
    ])).toStrictEqual([
      [
        'db',
        false,
        'Opted out by label',
        'check',
        'up-to-date',
        '2026-10-24T05:00:05.000Z',
      ],
      [
        'pinned',
        false,
        'Pinned image',
        undefined,
        undefined,
        undefined,
      ],
      [
        'shared',
        false,
        'Shared network namespace',
        undefined,
        undefined,
        undefined,
      ],
      [
        'web',
        true,
        'Managed',
        'update',
        'updated',
        '2026-10-24T04:00:05.000Z',
      ],
    ]);

    expect(rows.find((row) => row['name'] === 'web')).toMatchObject({
      fullId: 'aaaaaaaaaaaa1111',
      id: 'aaaaaaaaaaaa',
    });

    return;
  });

  it('manages Outpost itself and explains automatic removal', () => {
    const containers: Tests_Routes_Dashboard_BuildContainerRows_ManagesOutpostItselfAndExplainsAutomaticRemoval_Containers = [
      {
        Id: 'eeeeeeeeeeee5555',
        Names: ['/outpost'],
        Image: 'ghcr.io/cbnventures/outpost:latest',
        ImageID: 'sha256:5',
        Labels: {},
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        State: 'running',
      },
      {
        Id: 'ffffffffffff6666',
        Names: ['/cleanup'],
        Image: 'alpine:3',
        ImageID: 'sha256:6',
        Labels: {},
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: true,
        },
        State: 'running',
      },
    ];
    const rows: Tests_Routes_Dashboard_BuildContainerRows_ManagesOutpostItselfAndExplainsAutomaticRemoval_Rows = buildContainerRows(containers, {
      labelMode: 'opt-out',
      selfId: 'eeeeeeeeeeee',
      monitorOnly: true,
    }, [], []);
    const unknownSelfRows: Tests_Routes_Dashboard_BuildContainerRows_ManagesOutpostItselfAndExplainsAutomaticRemoval_Rows = buildContainerRows(containers, {
      labelMode: 'opt-out',
      selfId: undefined,
      monitorOnly: false,
    }, [], []);

    expect(rows.map((row) => [
      row['name'],
      row['managed'],
      row['note'],
      row['self'],
      row['monitorOnly'],
    ])).toStrictEqual([
      [
        'cleanup',
        false,
        'Automatic removal enabled',
        false,
        true,
      ],
      [
        'outpost',
        true,
        'Managed',
        true,
        true,
      ],
    ]);

    expect(unknownSelfRows.find((row) => row['name'] === 'outpost')).toMatchObject({
      managed: false,
      note: 'Outpost container',
      self: false,
    });

    return;
  });

  it('combines label and dashboard backup volumes by container name and explains each mount', () => {
    const recreatedId: Tests_Routes_Dashboard_BuildContainerRows_CombinesLabelAndDashboardBackupVolumesByContainerNameAndExplainsEachMount_RecreatedId = `ffffffffffff${'6'.repeat(52)}`;
    const rows: Tests_Routes_Dashboard_BuildContainerRows_CombinesLabelAndDashboardBackupVolumesByContainerNameAndExplainsEachMount_Rows = buildContainerRows([
      {
        Id: recreatedId,
        Names: ['/web'],
        Image: 'nginx:2',
        ImageID: 'sha256:6',
        Labels: { 'io.cbnventures.outpost.backup-volumes': '/config' },
        State: 'running',
      },
      {
        Id: `aaaaaaaaaaaa${'7'.repeat(52)}`,
        Names: ['/outpost'],
        Image: 'cbnventures/outpost:latest',
        ImageID: 'sha256:7',
        State: 'running',
      },
    ], {
      labelMode: 'opt-out',
      selfId: `aaaaaaaaaaaa${'7'.repeat(52)}`,
      monitorOnly: false,
    }, [], [
      {
        Id: recreatedId,
        Name: '/web',
        Image: 'sha256:6',
        Config: { Image: 'nginx:2' },
        HostConfig: { NetworkMode: 'bridge' },
        NetworkSettings: { Networks: { bridge: {} } },
        Mounts: [
          {
            Type: 'volume',
            Name: 'web-config',
            Destination: '/config',
            RW: true,
          },
          {
            Type: 'volume',
            Name: 'web-data',
            Destination: '/data',
            RW: true,
          },
          {
            Type: 'volume',
            Name: 'outpost-data',
            Destination: '/outpost',
            RW: true,
          },
        ],
        State: {
          Running: true,
          Status: 'running',
        },
      },
      {
        Id: `aaaaaaaaaaaa${'7'.repeat(52)}`,
        Name: '/outpost',
        Image: 'sha256:7',
        Config: { Image: 'cbnventures/outpost:latest' },
        HostConfig: { NetworkMode: 'bridge' },
        NetworkSettings: { Networks: { bridge: {} } },
        Mounts: [{
          Type: 'volume',
          Name: 'outpost-data',
          Destination: '/config',
          RW: true,
        }],
        State: {
          Running: true,
          Status: 'running',
        },
      },
    ], {
      allContainers: [],
      dataDirectory: '/config',
      selections: { web: ['/data'] },
    });

    expect(rows.find((row) => row['name'] === 'web')).toMatchObject({
      backupVolumes: [
        '/config',
        '/data',
      ],
      backupVolumeMounts: [
        {
          path: '/config',
          volumeName: 'web-config',
          eligible: true,
          source: 'label',
          selected: true,
        },
        {
          path: '/data',
          volumeName: 'web-data',
          eligible: true,
          source: 'setting',
          selected: true,
        },
        {
          path: '/outpost',
          volumeName: 'outpost-data',
          eligible: false,
          reason: 'Holds Outpost\'s own data',
          selected: false,
        },
      ],
    });

    return;
  });

  it('surfaces database auto-protection and backup volumes on rows', () => {
    const rows: Tests_Routes_Dashboard_BuildContainerRows_SurfacesDatabaseAutoProtectionAndBackupVolumesOnRows_Rows = buildContainerRows([{
      Id: 'eeeeeeeeeeee5555',
      Names: ['/db'],
      Image: 'postgres:17',
      ImageID: 'sha256:5',
      Labels: { 'io.cbnventures.outpost.backup-volumes': '/var/lib/postgresql/data' },
      HostConfig: {
        NetworkMode: 'bridge',
        AutoRemove: false,
      },
      State: 'running',
    }], {
      labelMode: 'opt-out',
      selfId: undefined,
      monitorOnly: false,
    }, [], [{
      Id: 'eeeeeeeeeeee5555',
      Name: '/db',
      Image: 'sha256:5',
      Config: { Image: 'postgres:17' },
      HostConfig: {
        NetworkMode: 'bridge',
        AutoRemove: false,
      },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    }]);

    expect(rows[0]).toMatchObject({
      backupVolumes: ['/var/lib/postgresql/data'],
      databaseImage: true,
      managed: true,
      monitorOnly: true,
      monitorOnlyReason: 'database-default',
    });

    return;
  });

  it('builds a row for a container named like a built-in object property', () => {
    const rows: Tests_Routes_Dashboard_BuildContainerRows_BuildsARowForAContainerNamedLikeABuiltInObjectProperty_Rows = buildContainerRows([{
      Id: 'ffffffffffff8888',
      Names: ['/constructor'],
      Image: 'nginx:1',
      ImageID: 'sha256:8',
      Labels: {},
      State: 'running',
    }], {
      labelMode: 'opt-out',
      selfId: undefined,
      monitorOnly: false,
    }, [], [], {
      allContainers: [],
      dataDirectory: '/config',
      selections: { web: ['/data'] },
    });

    expect(rows[0]).toMatchObject({
      backupVolumes: [],
      backupVolumeMounts: [],
      name: 'constructor',
    });

    return;
  });

  return;
});

/**
 * Tests - Routes - Dashboard - Build Settings.
 *
 * Ensures editable behavior stays separate from bootstrap paths.
 * This keeps the public response safe for both the dashboard and scoped API clients.
 *
 * @since 1.0.0
 */
describe('buildSettings', () => {
  it('keeps runtime and system config separate', () => {
    const settings: Tests_Routes_Dashboard_BuildSettings_KeepsRuntimeAndSystemConfigSeparate_Settings = buildSettings(loadConfig({
      DOCKER_HOST: 'tcp://docker:2375',
      OUTPOST_DATA_DIRECTORY: '/var/lib/outpost',
    }));

    // The schedule runs in the time zone of this process, which TZ sets.
    const timeZone: Tests_Routes_Dashboard_BuildSettings_KeepsRuntimeAndSystemConfigSeparate_TimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    expect(settings).toEqual({
      runtime: {
        cleanup: true,
        healthTimeoutSeconds: 900,
        labelMode: 'opt-out',
        monitorOnly: false,
        runOnStart: false,
        schedule: '0 0 4 * * *',
        settleSeconds: 10,
        stopTimeoutSeconds: 30,
        volumeBackupMaxMib: 512,
      },
      system: {
        dataDirectory: '/var/lib/outpost',
        dockerHost: 'tcp://docker:2375',
        timeZone,
      },
    });

    return;
  });

  return;
});
