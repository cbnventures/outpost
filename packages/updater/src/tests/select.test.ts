import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  isDatabaseImage,
  resolveMonitorOnly,
  selectContainers,
  sortByDependencies,
} from '../select.js';

import type {
  Tests_Select_Containers,
  Tests_Select_SelectContainers_AppliesLabelModesToOutpostToo_Selection,
  Tests_Select_SelectContainers_LeavesOutpostImagesAloneWhenItsOwnIdIsUnknown_Selection,
  Tests_Select_SelectContainers_SkipsNetworkNamespacePairsAndAutoRemove_Selection,
  Tests_Select_SortByDependencies_UpdatesDependenciesFirst_Names,
} from '../types/tests/select.test.d.ts';

/**
 * Select - Containers.
 *
 * Running containers covering each selection rule: plain, opted out,
 * opted in, digest-pinned, Outpost itself, and a Compose pair.
 *
 * @since 0.0.1
 */
const containers: Tests_Select_Containers = [
  {
    Id: 'aaa1',
    Names: ['/app'],
    Image: 'example/app:1',
    ImageID: 'sha256:1',
    Labels: {
      'com.docker.compose.project': 'shop',
      'com.docker.compose.service': 'app',
      'com.docker.compose.depends_on': 'db:service_healthy:false',
    },
    State: 'running',
  },
  {
    Id: 'bbb2',
    Names: ['/db'],
    Image: 'postgres:17',
    ImageID: 'sha256:2',
    Labels: {
      'com.docker.compose.project': 'shop',
      'com.docker.compose.service': 'db',
      'io.cbnventures.outpost.enable': 'true',
    },
    State: 'running',
  },
  {
    Id: 'ccc3',
    Names: ['/legacy'],
    Image: 'legacy:1',
    ImageID: 'sha256:3',
    Labels: { 'io.cbnventures.outpost.enable': 'false' },
    State: 'running',
  },
  {
    Id: 'ddd4',
    Names: ['/pinned'],
    Image: 'redis@sha256:abc',
    ImageID: 'sha256:4',
    Labels: {},
    State: 'running',
  },
  {
    Id: 'eee5',
    Names: ['/outpost'],
    Image: 'cbnventures/outpost:latest',
    ImageID: 'sha256:5',
    Labels: {},
    State: 'running',
  },
];

/**
 * Select - Containers.
 *
 * Checks both label modes against the same container list, Outpost's
 * own container included, and the guard for an unknown own ID.
 *
 * @since 0.0.1
 */
describe('selectContainers', () => {
  it('applies label modes to Outpost too', () => {
    const selection: Tests_Select_SelectContainers_AppliesLabelModesToOutpostToo_Selection = selectContainers(containers, {
      labelMode: 'opt-out',
      selfId: 'eee5',
    });

    expect(selection['candidates'].map((candidate) => candidate['Id'])).toStrictEqual([
      'aaa1',
      'bbb2',
      'ddd4',
      'eee5',
    ]);

    expect(selection['skipped']).toStrictEqual([]);

    expect(selectContainers(containers, {
      labelMode: 'opt-in',
      selfId: 'eee5',
    })['candidates'].map((candidate) => candidate['Id'])).toStrictEqual(['bbb2']);

    return;
  });

  it('leaves Outpost images alone when its own ID is unknown', () => {
    const selection: Tests_Select_SelectContainers_LeavesOutpostImagesAloneWhenItsOwnIdIsUnknown_Selection = selectContainers(containers, {
      labelMode: 'opt-out',
      selfId: undefined,
    });

    expect(selection['candidates'].map((candidate) => candidate['Id'])).toStrictEqual([
      'aaa1',
      'bbb2',
      'ddd4',
    ]);

    expect(selection['skipped']).toStrictEqual([{
      container: 'outpost',
      image: 'cbnventures/outpost:latest',
      status: 'skipped',
      detail: 'Outpost couldn\'t find its own container, so it leaves Outpost containers alone',
    }]);

    return;
  });

  it('skips network namespace pairs and automatic removal', () => {
    const selection: Tests_Select_SelectContainers_SkipsNetworkNamespacePairsAndAutoRemove_Selection = selectContainers([
      {
        Id: 'owner-id-123456',
        Names: ['/vpn'],
        Image: 'vpn:1',
        ImageID: 'sha256:owner',
        Labels: {},
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: false,
        },
        State: 'running',
      },
      {
        Id: 'dependent-id-123456',
        Names: ['/app'],
        Image: 'app:1',
        ImageID: 'sha256:dependent',
        Labels: {},
        HostConfig: {
          NetworkMode: 'container:owner-id-123456',
          AutoRemove: false,
        },
        State: 'running',
      },
      {
        Id: 'temporary-id-123456',
        Names: ['/backup'],
        Image: 'backup:1',
        ImageID: 'sha256:temporary',
        Labels: {},
        HostConfig: {
          NetworkMode: 'bridge',
          AutoRemove: true,
        },
        State: 'running',
      },
    ], {
      labelMode: 'opt-out',
      selfId: undefined,
    });

    expect(selection['candidates']).toStrictEqual([]);

    expect(selection['skipped'].map((result) => result['detail'])).toStrictEqual([
      'Has containers sharing its network namespace',
      'Shares another container\'s network namespace',
      'Container is configured for automatic removal',
    ]);

    return;
  });

  return;
});

/**
 * Select - Sort By Dependencies.
 *
 * Checks that a Compose dependency is updated before the service that
 * depends on it.
 *
 * @since 0.0.1
 */
describe('sortByDependencies', () => {
  it('updates dependencies first', () => {
    const names: Tests_Select_SortByDependencies_UpdatesDependenciesFirst_Names = sortByDependencies(containers.slice(0, 2)).map((container) => container['Names'][0] ?? '');

    expect(names).toStrictEqual([
      '/db',
      '/app',
    ]);

    return;
  });

  return;
});

/**
 * Select - Is Database Image.
 *
 * Checks that known database and stateful images are detected across
 * registries, organizations, tags, and digests, while ordinary app images
 * and raw image IDs are not.
 *
 * @since 1.3.0
 */
describe('isDatabaseImage', () => {
  it('detects known database and stateful images across registries and orgs', () => {
    expect(isDatabaseImage('postgres:17')).toBe(true);

    expect(isDatabaseImage('library/postgres:16')).toBe(true);

    expect(isDatabaseImage('docker.io/library/postgres:16-alpine')).toBe(true);

    expect(isDatabaseImage('docker.io/mongo:7')).toBe(true);

    expect(isDatabaseImage('bitnami/postgresql:16')).toBe(true);

    expect(isDatabaseImage('timescale/timescaledb:latest-pg16')).toBe(true);

    expect(isDatabaseImage('timescale/timescaledb-ha:pg16')).toBe(true);

    expect(isDatabaseImage('pgvector/pgvector:pg16')).toBe(true);

    expect(isDatabaseImage('postgis/postgis:16-3.4')).toBe(true);

    expect(isDatabaseImage('redis@sha256:abc123')).toBe(true);

    expect(isDatabaseImage('valkey/valkey:8')).toBe(true);

    expect(isDatabaseImage('clickhouse/clickhouse-server:24')).toBe(true);

    expect(isDatabaseImage('victoriametrics/victoria-metrics:v1')).toBe(true);

    expect(isDatabaseImage('prom/prometheus:latest')).toBe(true);

    expect(isDatabaseImage('qdrant/qdrant:latest')).toBe(true);

    expect(isDatabaseImage('minio/minio:latest')).toBe(true);

    expect(isDatabaseImage('POSTGRES:16')).toBe(true);

    return;
  });

  it('ignores non-database images and raw image IDs', () => {
    expect(isDatabaseImage('nginx:1')).toBe(false);

    expect(isDatabaseImage('ghcr.io/cbnventures/outpost:latest')).toBe(false);

    expect(isDatabaseImage('node:24-slim')).toBe(false);

    expect(isDatabaseImage('mongo-express:latest')).toBe(false);

    expect(isDatabaseImage('adminer:latest')).toBe(false);

    expect(isDatabaseImage('sha256:abcdef123456')).toBe(false);

    return;
  });

  return;
});

/**
 * Select - Resolve Monitor Only.
 *
 * Checks monitor-only precedence across global mode, container labels,
 * and automatic database protection in opt-out mode.
 *
 * @since 1.3.0
 */
describe('resolveMonitorOnly', () => {
  it('defaults known database images to monitor-only in opt-out mode', () => {
    expect(resolveMonitorOnly('postgres:17', {}, {
      labelMode: 'opt-out',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: true,
      reason: 'database-default',
    });

    expect(resolveMonitorOnly('nginx:1', {}, {
      labelMode: 'opt-out',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: false,
      reason: undefined,
    });

    return;
  });

  it('lets explicit enable or monitor-only labels override database protection', () => {
    expect(resolveMonitorOnly('postgres:17', {
      'io.cbnventures.outpost.enable': 'false',
    }, {
      labelMode: 'opt-out',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: false,
      reason: undefined,
    });

    expect(resolveMonitorOnly('postgres:17', {
      'io.cbnventures.outpost.enable': 'true',
    }, {
      labelMode: 'opt-out',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: false,
      reason: undefined,
    });

    expect(resolveMonitorOnly('postgres:17', {
      'io.cbnventures.outpost.monitor-only': 'false',
    }, {
      labelMode: 'opt-out',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: false,
      reason: undefined,
    });

    expect(resolveMonitorOnly('postgres:17', {
      'io.cbnventures.outpost.enable': 'true',
      'io.cbnventures.outpost.monitor-only': 'true',
    }, {
      labelMode: 'opt-out',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: true,
      reason: 'label',
    });

    expect(resolveMonitorOnly('postgres:17', {
      'io.cbnventures.outpost.enable': 'true',
    }, {
      labelMode: 'opt-in',
      monitorOnly: false,
    })).toStrictEqual({
      monitorOnly: false,
      reason: undefined,
    });

    expect(resolveMonitorOnly('postgres:17', {
      'io.cbnventures.outpost.monitor-only': 'false',
    }, {
      labelMode: 'opt-out',
      monitorOnly: true,
    })).toStrictEqual({
      monitorOnly: true,
      reason: 'global',
    });

    return;
  });

  return;
});
