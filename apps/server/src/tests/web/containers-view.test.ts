import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  ContainersView,
  UpdateAllConfirmDialog,
  updateAllSummary,
  UpdateConfirmationDialog,
  updateConfirmationMessage,
} from '../../web/containers-view.js';
import { ImageName } from '../../web/image-name.js';
import { checkedLabelPattern } from '@/web/regex.js';

import type {
  Tests_Web_ContainersView_ContainersView_FlagsEachChosenPathThatCannotBeBackedUpOnTheRow_Container,
  Tests_Web_ContainersView_ContainersView_FlagsEachChosenPathThatCannotBeBackedUpOnTheRow_Html,
  Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Container,
  Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Html,
  Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Overview,
  Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Container,
  Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Html,
  Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Overview,
  Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Containers,
  Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Html,
  Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Overview,
  Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Containers,
  Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Html,
  Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Overview,
  Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Container,
  Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Html,
  Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Overview,
  Tests_Web_ContainersView_ImageName_WrapsOnlyAfterImageDelimiters_Html,
  Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_Containers,
  Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_DialogHtml,
  Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_ViewHtml,
  Tests_Web_ContainersView_UpdateConfirmationDialog_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_ExplainsWhatADatabaseUpdateRisksWithoutBackupVolumes_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_ExplainsWhatADatabaseUpdateRisksWithoutBackupVolumes_Html,
  Tests_Web_ContainersView_UpdateConfirmationDialog_Html,
  Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_DescribedBy,
  Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_Html,
  Tests_Web_ContainersView_UpdateConfirmationDialog_NamesOnlyTheLabelWhenTheRowHasNoBackupVolumesButton_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_NamesOnlyTheLabelWhenTheRowHasNoBackupVolumesButton_Html,
  Tests_Web_ContainersView_UpdateConfirmationDialog_OnCancel,
  Tests_Web_ContainersView_UpdateConfirmationDialog_OnConfirm,
  Tests_Web_ContainersView_UpdateConfirmationDialog_SaysNothingIsRestoredWhenRollbackIsOffForBackupVolumes_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_SaysNothingIsRestoredWhenRollbackIsOffForBackupVolumes_Html,
  Tests_Web_ContainersView_UpdateConfirmationDialog_SaysTheReplacementIsKeptWhenRollbackIsTurnedOff_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_Container,
  Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_DescribedBy,
  Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_Html,
} from '@/types/tests/web/containers-view.test.d.ts';

/**
 * Containers View - Containers View.
 *
 * Covers the table's accessible action heading and the completed-action time.
 * Static markup also exposes the safe wrapping tokens used in result details.
 *
 * @since 1.1.0
 */
describe('ContainersView', () => {
  it('renders an accessible Actions header', () => {
    const container: Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Container = {
      fullId: 'a'.repeat(64),
      id: 'aaaaaaaaaaaa',
      image: 'localhost:22690/e2e/app:latest',
      lastAction: 'update',
      lastCheckedAt: '2026-10-24T04:00:05.000Z',
      lastDetail: 'Recreated with localhost:22690/e2e/app:latest',
      lastStatus: 'updated',
      managed: true,
      monitorOnly: false,
      name: 'web',
      note: 'Managed',
      self: true,
      state: 'running',
    };
    const overview: Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Overview = {
      labelMode: 'opt-out',
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 1,
        failed: 0,
        updated: 1,
      },
    };
    const html: Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Html = renderToStaticMarkup(createElement(ContainersView, {
      containers: [container],
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview,
    }));

    expect(html).toContain('<th class="cell-actions" scope="col"><span class="visually-hidden">Actions</span></th>');

    expect(html).toContain('Updated ');

    expect(html).toContain('<span>Recreated</span> <span>with</span> <span>localhost:</span><wbr/><span>22690/</span><wbr/><span>e2e/</span><wbr/><span>app:</span><wbr/><span>latest</span>');

    expect(html).toContain(`title="${'a'.repeat(64)}"><span>aaaaaaaaaaaa</span>`);

    expect(html).toContain('Managed\u00a0·\u00a0');

    return;
  });

  it('uses Checked for every result other than updated', () => {
    const containers: Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Containers = [
      {
        fullId: 'a'.repeat(64),
        id: 'aaaaaaaaaaaa',
        image: 'example/rolled-back:latest',
        lastAction: 'update',
        lastCheckedAt: '2026-11-06T04:00:00.000Z',
        lastDetail: 'Rolled back',
        lastStatus: 'rolled-back',
        managed: true,
        monitorOnly: false,
        name: 'rolled-back',
        note: 'Managed',
        self: false,
        state: 'running',
      },
      {
        fullId: 'b'.repeat(64),
        id: 'bbbbbbbbbbbb',
        image: 'example/held:latest',
        lastAction: 'update',
        lastCheckedAt: '2026-11-06T04:01:00.000Z',
        lastDetail: 'Held',
        lastStatus: 'held',
        managed: true,
        monitorOnly: false,
        name: 'held',
        note: 'Managed',
        self: false,
        state: 'running',
      },
      {
        fullId: 'c'.repeat(64),
        id: 'cccccccccccc',
        image: 'example/failed:latest',
        lastAction: 'update',
        lastCheckedAt: '2026-11-06T04:02:00.000Z',
        lastDetail: 'Failed',
        lastStatus: 'failed',
        managed: true,
        monitorOnly: false,
        name: 'failed',
        note: 'Managed',
        self: false,
        state: 'running',
      },
      {
        fullId: 'd'.repeat(64),
        id: 'dddddddddddd',
        image: 'example/up-to-date:latest',
        lastAction: 'update',
        lastCheckedAt: '2026-11-06T04:03:00.000Z',
        lastDetail: 'Up to date',
        lastStatus: 'up-to-date',
        managed: true,
        monitorOnly: false,
        name: 'up-to-date',
        note: 'Managed',
        self: false,
        state: 'running',
      },
    ];
    const overview: Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Overview = {
      labelMode: 'opt-out',
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 1,
        failed: 2,
        updated: 0,
      },
    };
    const html: Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Html = renderToStaticMarkup(createElement(ContainersView, {
      containers,
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview,
    }));

    expect(html.match(new RegExp(checkedLabelPattern, 'gu'))).toHaveLength(8);

    expect(html).not.toContain('Updated ');

    return;
  });

  it('uses the short result summary instead of recovery detail', () => {
    const container: Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Container = {
      fullId: 'a'.repeat(64),
      id: 'aaaaaaaaaaaa',
      image: 'localhost:22690/e2e/a-very-long-repository-name/with-nested-path-segments/app:latest',
      lastAction: 'update',
      lastCheckedAt: '2026-11-06T04:04:13.000Z',
      lastDetail: `New container unhealthy; previous container ${'c'.repeat(64)} used image sha256:${'d'.repeat(64)}; previous container config summary: {"configuredImage":"localhost:22690/e2e/a-very-long-repository-name/with-nested-path-segments/app:latest"}`,
      lastStatus: 'kept-unhealthy',
      lastSummary: 'Replacement failed its startup check; previous container kept as e2e-app-outpost-kept-20261106T040413Z',
      managed: true,
      monitorOnly: false,
      name: 'e2e-app',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const overview: Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Overview = {
      labelMode: 'opt-out',
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 1,
        failed: 1,
        updated: 0,
      },
    };
    const html: Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Html = renderToStaticMarkup(createElement(ContainersView, {
      containers: [container],
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview,
    }));

    expect(html).toContain('Replacement failed its startup check');

    expect(html).not.toContain('previous container config summary');

    expect(html).not.toContain('cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc');

    expect(html).toContain('<span>e2e-</span><wbr/><span>app-</span><wbr/><span>outpost-</span><wbr/><span>kept-</span><wbr/>');

    return;
  });

  it('shows the database hint and backup volume paths as visible text', () => {
    const containers: Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Containers = [
      {
        databaseImage: true,
        fullId: 'a'.repeat(64),
        id: 'aaaaaaaaaaaa',
        image: 'postgres:17',
        managed: true,
        monitorOnly: true,
        monitorOnlyReason: 'database-default',
        name: 'db',
        note: 'Managed',
        self: false,
        state: 'running',
      },
      {
        backupVolumeMounts: [
          {
            eligible: true,
            path: '/config',
            selected: true,
            source: 'label',
            volumeName: 'app-config',
          },
          {
            eligible: true,
            path: '/data',
            selected: true,
            source: 'setting',
            volumeName: 'app-data',
          },
        ],
        backupVolumes: [
          '/config',
          '/data',
        ],
        fullId: 'b'.repeat(64),
        id: 'bbbbbbbbbbbb',
        image: 'example/app:latest',
        managed: true,
        monitorOnly: false,
        name: 'app',
        note: 'Managed',
        self: false,
        state: 'running',
      },
    ];
    const overview: Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Overview = {
      labelMode: 'opt-out',
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 0,
        failed: 0,
        updated: 0,
      },
    };
    const html: Tests_Web_ContainersView_ContainersView_ShowsTheDatabaseHintAndBackupVolumePathsAsVisibleText_Html = renderToStaticMarkup(createElement(ContainersView, {
      containers,
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onSaveBackupVolumes: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview,
    }));

    expect(html).toContain('aria-label="Choose backup volumes for app"');

    expect(html).not.toContain('aria-label="Choose backup volumes for db"');

    expect(html).toContain('<span class="container-note">Database (monitor only)</span><span class="container-note container-hint">Checks only. To allow updates, add the label <code>io.<wbr/>cbnventures.<wbr/>outpost.<wbr/>enable=true</code>.</span>');

    expect(html).toContain('<span class="container-note">Backup volumes:</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/config</span></span> (label)</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/data</span></span> (set here)</span>');

    expect(html).toContain([
      'Managed',
      'Database (monitor only): checks only. To allow updates, add the label io.cbnventures.outpost.enable=true',
    ].join(String.fromCharCode(160, 183, 160)));

    expect(html).toContain([
      'Managed',
      'Backup volumes: /config (label), /data (set here)',
    ].join(String.fromCharCode(160, 183, 160)));

    expect(html).not.toContain('title="Database image protected');

    return;
  });

  it('shows the Backup volumes button for a saved path that is no longer mounted', () => {
    const container: Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Container = {
      backupVolumeMounts: [{
        eligible: false,
        path: '/old-data',
        reason: 'No longer mounted',
        selected: true,
        source: 'setting',
      }],
      backupVolumes: ['/old-data'],
      fullId: 'c'.repeat(64),
      id: 'cccccccccccc',
      image: 'example/app:latest',
      managed: true,
      monitorOnly: false,
      name: 'app',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const overview: Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Overview = {
      labelMode: 'opt-out',
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 0,
        failed: 0,
        updated: 0,
      },
    };
    const html: Tests_Web_ContainersView_ContainersView_ShowsTheBackupVolumesButtonForASavedPathThatIsNoLongerMounted_Html = renderToStaticMarkup(createElement(ContainersView, {
      containers: [container],
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onSaveBackupVolumes: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview,
    }));

    expect(html).toContain('aria-label="Choose backup volumes for app"');

    expect(html).toContain('<span class="container-note">Backup volumes:</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/old-data</span></span> (no longer mounted)</span>');

    return;
  });

  it('flags each chosen path that cannot be backed up on the row', () => {
    const container: Tests_Web_ContainersView_ContainersView_FlagsEachChosenPathThatCannotBeBackedUpOnTheRow_Container = {
      backupVolumeMounts: [
        {
          eligible: false,
          path: '/config',
          reason: 'Read-only',
          selected: true,
          source: 'label',
          volumeName: 'app-config',
        },
        {
          eligible: false,
          path: '/import',
          reason: 'Host folder, never backed up',
          selected: true,
          source: 'label',
        },
        {
          eligible: false,
          path: '/logs',
          reason: 'Also used by sonarr',
          selected: true,
          source: 'setting',
          volumeName: 'shared-logs',
        },
        {
          eligible: true,
          path: '/usr/src/app/upload',
          selected: true,
          source: 'setting',
          volumeName: 'app-upload',
        },
        {
          eligible: false,
          path: '/x',
          reason: 'Not mounted',
          selected: true,
          source: 'label',
        },
      ],
      backupVolumes: [
        '/config',
        '/import',
        '/logs',
        '/usr/src/app/upload',
        '/x',
      ],
      fullId: 'c'.repeat(64),
      id: 'cccccccccccc',
      image: 'example/app:latest',
      managed: true,
      monitorOnly: false,
      name: 'app',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_ContainersView_FlagsEachChosenPathThatCannotBeBackedUpOnTheRow_Html = renderToStaticMarkup(createElement(ContainersView, {
      containers: [container],
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onSaveBackupVolumes: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview: {
        labelMode: 'opt-out',
        monitorOnly: false,
        running: false,
        schedule: '0 0 4 * * *',
        timeZone: 'UTC',
        totals: {
          cycles: 0,
          failed: 0,
          updated: 0,
        },
      },
    }));

    expect(html).toContain('<span class="container-note">Backup volumes:</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/config</span></span> (label, read-only: can&#x27;t back up)</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/import</span></span> (label, host folder: can&#x27;t back up)</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/logs</span></span> (also used by sonarr: can&#x27;t back up)</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/usr</span><span>/src</span><span>/app</span><span>/upload</span></span> (set here)</span><span class="container-note backup-volume-entry"><span class="backup-volume-path"><span>/x</span></span> (label, not mounted: can&#x27;t back up)</span>');

    expect(html).toContain('Backup volumes: /config (label, read-only: can&#x27;t back up), /import (label, host folder: can&#x27;t back up), /logs (also used by sonarr: can&#x27;t back up), /usr/src/app/upload (set here), /x (label, not mounted: can&#x27;t back up)');

    return;
  });

  return;
});

/**
 * Containers View - Image Name.
 *
 * Verifies separators stay with their preceding token, leaving the browser a
 * wrap opportunity only after each registry, path, tag, or digest delimiter.
 *
 * @since 1.1.0
 */
describe('ImageName', () => {
  it('wraps only after image delimiters', () => {
    const html: Tests_Web_ContainersView_ImageName_WrapsOnlyAfterImageDelimiters_Html = renderToStaticMarkup(createElement(ImageName, {
      image: 'localhost:22690/e2e/uptodate-app:latest',
    }));

    expect(html).toContain('<span>localhost:</span><wbr/><span>22690/</span><wbr/><span>e2e/</span><wbr/><span>uptodate-app:</span><wbr/><span>latest</span>');

    expect(html).not.toContain('<span>uptodate-</span><wbr/><span>app:</span>');

    return;
  });

  it('keeps long path segments together and shortens full Docker IDs', () => {
    const imageHtml: Tests_Web_ContainersView_ImageName_WrapsOnlyAfterImageDelimiters_Html = renderToStaticMarkup(createElement(ImageName, {
      image: `localhost:22690/e2e/a-very-long-repository-name/with-nested-path-segments/app@sha256:${'a'.repeat(64)}`,
    }));

    expect(imageHtml).toContain('<span>a-very-long-repository-name/</span><wbr/>');

    expect(imageHtml).not.toContain('<span>a-very-long-</span>');

    expect(imageHtml).toContain(`data-full-value="${'a'.repeat(64)}" title="${'a'.repeat(64)}">aaaaaaaaaaaa…</span>`);

    return;
  });

  return;
});

/**
 * Containers View - Update Confirmation Dialog.
 *
 * Keeps the unsafe choice off initially and never offers it for Outpost.
 * Server-rendered markup makes both guarantees observable without a browser.
 *
 * @since 1.1.0
 */
describe('UpdateConfirmationDialog', () => {
  it('shows the rollback override off by default for another container', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_Container = {
      fullId: 'a'.repeat(64),
      id: 'aaaaaaaaaaaa',
      image: 'nginx:1',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'web',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const onCancel: Tests_Web_ContainersView_UpdateConfirmationDialog_OnCancel = vi.fn();
    const onConfirm: Tests_Web_ContainersView_UpdateConfirmationDialog_OnConfirm = vi.fn();
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      onCancel,
      onConfirm,
    }));

    expect(html).toContain('type="checkbox"');

    expect(html).toContain('Keep the new container even if it fails its health check');

    expect(html).not.toContain('checked=""');

    return;
  });

  it('hides the rollback override for Outpost', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_Container = {
      fullId: 'b'.repeat(64),
      id: 'bbbbbbbbbbbb',
      image: 'cbnventures/outpost:latest',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'outpost',
      note: 'Managed',
      self: true,
      state: 'running',
    };
    const onCancel: Tests_Web_ContainersView_UpdateConfirmationDialog_OnCancel = vi.fn();
    const onConfirm: Tests_Web_ContainersView_UpdateConfirmationDialog_OnConfirm = vi.fn();
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      onCancel,
      onConfirm,
    }));

    expect(html).not.toContain('type="checkbox"');

    expect(html).not.toContain('Keep the new container even if it fails its health check');

    return;
  });

  it('requires rollback to stay off for a held image', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_Container = {
      fullId: 'c'.repeat(64),
      id: 'cccccccccccc',
      image: 'nginx:1',
      lastDetail: 'Rolled back last time; waiting for a newer image',
      lastStatus: 'held',
      managed: true,
      monitorOnly: false,
      name: 'web',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
    }));

    expect(html).toContain('Update without rollback');

    expect(html).toContain('waiting for a newer image');

    expect(html).toContain('checked=""');

    expect(html).toContain('disabled=""');

    return;
  });

  it('warns about rollback scope, backup volumes, and database images', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_Container = {
      backupVolumes: [
        '/config',
        '/data',
      ],
      databaseImage: true,
      fullId: 'd'.repeat(64),
      id: 'dddddddddddd',
      image: 'postgres:17',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'db',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      hasBackupVolumesButton: true,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
    }));

    const describedBy: Tests_Web_ContainersView_UpdateConfirmationDialog_WarnsAboutRollbackScopeBackupVolumesAndDatabaseImages_DescribedBy = (html.split('aria-describedby="')[1] ?? '').split('"')[0] ?? '';

    expect(html).toContain('Rollback restores the previous container and image. It doesn&#x27;t undo changes to external databases or to volumes that aren&#x27;t backup volumes. Choose backup volumes with <strong>Backup volumes</strong> on this page or the <code>io.cbnventures.outpost.backup-volumes</code> label.');

    expect(html).toContain('Outpost copies /config, /data while the container is stopped. If the update fails, it saves the failed version&#x27;s data, then puts these volumes back as they were. Host folders aren&#x27;t copied. If another container also mounts one of these volumes, Outpost stops before changing anything.');

    expect(html).toContain('This looks like a database. If the update fails, Outpost restores the volumes listed above, but data stored anywhere else isn&#x27;t undone, and the old version may not start. Back up its data before you update.');

    expect(html).toContain('class="backup-secret-warning"');

    expect(describedBy.split(' ')).toHaveLength(4);

    for (const id of describedBy.split(' ')) {
      expect(html).toContain(`id="${id}"`);
    }

    return;
  });

  it('explains what a database update risks without backup volumes', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_ExplainsWhatADatabaseUpdateRisksWithoutBackupVolumes_Container = {
      databaseImage: true,
      fullId: 'e'.repeat(64),
      id: 'eeeeeeeeeeee',
      image: 'postgres:17',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'db',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_ExplainsWhatADatabaseUpdateRisksWithoutBackupVolumes_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
    }));

    expect(html).toContain('This looks like a database. If the new version changes its stored data, a rollback won&#x27;t undo that, and the old version may not start. Back up its data before you update.');

    expect(html).not.toContain('Outpost copies these Docker volumes');

    return;
  });

  it('says nothing is restored when rollback is off for backup volumes', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_SaysNothingIsRestoredWhenRollbackIsOffForBackupVolumes_Container = {
      backupVolumes: ['/config'],
      fullId: 'f'.repeat(64),
      id: 'ffffffffffff',
      image: 'nginx:1',
      lastDetail: 'Rolled back last time; waiting for a newer image',
      lastStatus: 'held',
      managed: true,
      monitorOnly: false,
      name: 'web',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_SaysNothingIsRestoredWhenRollbackIsOffForBackupVolumes_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
    }));

    expect(html).toContain('Rollback is off, so if the new container fails, Outpost keeps it as it is and doesn&#x27;t restore these Docker volumes: /config. The copies taken before the update are deleted. If another container also mounts one of these volumes, Outpost stops before changing anything.');

    expect(html).not.toContain('restores each volume exactly');

    return;
  });

  it('says the replacement is kept when rollback is turned off', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_SaysTheReplacementIsKeptWhenRollbackIsTurnedOff_Container = {
      fullId: 'f'.repeat(64),
      id: 'ffffffffffff',
      image: 'nginx:1',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'web',
      note: 'Managed',
      self: false,
      state: 'running',
    };

    expect(updateConfirmationMessage(container, false)).toBe('Outpost will recreate web with the new image and normally roll back the container and image if its health check fails.');

    expect(updateConfirmationMessage(container, true)).toBe('Outpost will recreate web with the new image and keep it even if its health check fails.');

    expect(updateConfirmationMessage({
      ...container,
      lastStatus: 'held',
    }, true)).toBe('web was rolled back from this image last time. Outpost is waiting for a newer image; proceeding now requires rollback to stay off so you can keep and inspect the rejected replacement.');

    expect(updateConfirmationMessage({
      ...container,
      self: true,
    }, false)).toBe('Outpost updates itself after every other selected container, then the dashboard reconnects on its own.');

    return;
  });

  it('names only the label when the row has no Backup volumes button', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_NamesOnlyTheLabelWhenTheRowHasNoBackupVolumesButton_Container = {
      fullId: 'f'.repeat(64),
      id: 'ffffffffffff',
      image: 'nginx:1',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'web',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_NamesOnlyTheLabelWhenTheRowHasNoBackupVolumesButton_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
    }));

    expect(html).toContain('Rollback restores the previous container and image. It doesn&#x27;t undo changes to external databases or to volumes that aren&#x27;t backup volumes. Choose backup volumes with the <code>io.cbnventures.outpost.backup-volumes</code> label.');

    expect(html).not.toContain('<strong>Backup volumes</strong>');

    return;
  });

  it('lists only the volumes Outpost can copy and blocks the update until the others are removed', () => {
    const container: Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_Container = {
      backupVolumeMounts: [
        {
          eligible: false,
          path: '/import',
          reason: 'Host folder, never backed up',
          selected: true,
          source: 'label',
        },
        {
          eligible: false,
          path: '/logs',
          reason: 'Also used by jellyfin',
          selected: true,
          source: 'setting',
          volumeName: 'media-logs',
        },
        {
          eligible: true,
          path: '/upload',
          selected: true,
          source: 'setting',
          volumeName: 'immich-upload',
        },
        {
          eligible: false,
          path: '/x',
          reason: 'Not mounted',
          selected: true,
          source: 'label',
        },
      ],
      backupVolumes: [
        '/import',
        '/logs',
        '/upload',
        '/x',
      ],
      fullId: 'f'.repeat(64),
      id: 'ffffffffffff',
      image: 'ghcr.io/immich-app/immich-server:release',
      lastStatus: 'available',
      managed: true,
      monitorOnly: false,
      name: 'immich-server',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_Html = renderToStaticMarkup(createElement(UpdateConfirmationDialog, {
      container,
      hasBackupVolumesButton: true,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
    }));
    const describedBy: Tests_Web_ContainersView_UpdateConfirmationDialog_ListsOnlyTheVolumesOutpostCanCopyAndBlocksTheUpdateUntilTheOthersAreRemoved_DescribedBy = (html.split('aria-describedby="')[1] ?? '').split('"')[0] ?? '';

    expect(html).toContain('Outpost copies /upload while the container is stopped.');

    expect(html).not.toContain('Outpost copies /import');

    expect(html).not.toContain('/x while the container is stopped');

    expect(html).toContain('<span>Outpost won&#x27;t update immich-server until you fix: /import (remove from the label; host folder); /logs (clear under Backup volumes; also used by jellyfin); /x (remove from the label; not mounted).</span>');

    expect(html).toContain('<button class="button button-primary" disabled="" type="submit"><span>Update</span></button>');

    expect(describedBy.split(' ')).toHaveLength(4);

    for (const id of describedBy.split(' ')) {
      expect(html).toContain(`id="${id}"`);
    }

    return;
  });

  return;
});

/**
 * Containers View - Update All Confirm Dialog.
 *
 * Checks that Update all counts only the containers Outpost will update and
 * that its confirmation names each blocked container and what to fix first.
 *
 * @since 1.3.0
 */
describe('UpdateAllConfirmDialog', () => {
  it('counts only containers Outpost can update and names the ones it skips', () => {
    const containers: Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_Containers = [
      {
        fullId: 'a'.repeat(64),
        id: 'aaaaaaaaaaaa',
        image: 'nginx:1',
        lastStatus: 'available',
        managed: true,
        monitorOnly: false,
        name: 'web',
        note: 'Managed',
        self: false,
        state: 'running',
      },
      {
        backupVolumeMounts: [
          {
            eligible: false,
            path: '/import',
            reason: 'Host folder, never backed up',
            selected: true,
            source: 'label',
          },
          {
            eligible: false,
            path: '/old-data',
            reason: 'No longer mounted',
            selected: true,
            source: 'setting',
          },
        ],
        backupVolumes: [
          '/import',
          '/old-data',
        ],
        fullId: 'b'.repeat(64),
        id: 'bbbbbbbbbbbb',
        image: 'ghcr.io/immich-app/immich-server:release',
        lastStatus: 'available',
        managed: true,
        monitorOnly: false,
        name: 'immich-server',
        note: 'Managed',
        self: false,
        state: 'running',
      },
      {
        fullId: 'c'.repeat(64),
        id: 'cccccccccccc',
        image: 'jellyfin/jellyfin:10.10',
        lastStatus: 'available',
        managed: true,
        monitorOnly: true,
        name: 'jellyfin',
        note: 'Managed',
        self: false,
        state: 'running',
      },
    ];
    const viewHtml: Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_ViewHtml = renderToStaticMarkup(createElement(ContainersView, {
      containers,
      error: null,
      onRefresh: vi.fn(async () => undefined),
      onStartCheck: vi.fn(async () => undefined),
      onStartUpdate: vi.fn(async () => undefined),
      overview: {
        labelMode: 'opt-out',
        monitorOnly: false,
        running: false,
        schedule: '0 0 4 * * *',
        timeZone: 'UTC',
        totals: {
          cycles: 0,
          failed: 0,
          updated: 0,
        },
      },
    }));
    const dialogHtml: Tests_Web_ContainersView_UpdateAllConfirmDialog_CountsOnlyContainersOutpostCanUpdateAndNamesTheOnesItSkips_DialogHtml = renderToStaticMarkup(createElement(UpdateAllConfirmDialog, {
      containers,
      onCancel: vi.fn(),
      onConfirm: vi.fn(),
      open: true,
    }));

    expect(updateAllSummary(containers)).toStrictEqual({
      count: 1,
      skipped: ['immich-server will be skipped until you fix: /import (remove from the label; host folder); /old-data (clear under Backup volumes; no longer mounted).'],
    });

    expect(viewHtml).toContain('<span>Update all (1)</span>');

    expect(dialogHtml).toContain('<p class="container-note">immich-server will be skipped until you fix: /import (remove from the label; host folder); /old-data (clear under Backup volumes; no longer mounted).</p>');

    expect(dialogHtml).toContain('<button class="button button-primary" type="submit"><span>Update all</span></button>');

    return;
  });

  return;
});
