import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  BackupVolumesDialog,
  describeBackupVolumeRow,
} from '@/web/backup-volumes-dialog.tsx';

import type {
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Container,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Html,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Input,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Row,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Container,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Html,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Input,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_NoteId,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Row,
  Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_RowClass,
  Tests_Web_BackupVolumesDialog_DescribeBackupVolumeRow_KeepsAClearedPathEnabledAndExplainsLabelPaths_Mount,
} from '@/types/tests/web/backup-volumes-dialog.test.d.ts';

/**
 * Backup Volumes Dialog - Backup Volumes Dialog.
 *
 * Checks that every mount is a labelled checkbox, that label paths are
 * checked and locked, and that each reason is visible text.
 *
 * @since 1.3.0
 */
describe('BackupVolumesDialog', () => {
  it('lists each mount with a visible reason', () => {
    const container: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Container = {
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
        {
          eligible: true,
          path: '/logs',
          selected: false,
          volumeName: 'app-logs',
        },
        {
          eligible: false,
          path: '/media',
          reason: 'Host folder, never backed up',
          selected: false,
        },
        {
          eligible: false,
          path: '/cache',
          reason: 'Also used by worker',
          selected: true,
          source: 'setting',
          volumeName: 'shared-cache',
        },
      ],
      backupVolumes: [
        '/config',
        '/data',
        '/cache',
      ],
      fullId: 'a'.repeat(64),
      id: 'aaaaaaaaaaaa',
      image: 'example/app:latest',
      managed: true,
      monitorOnly: false,
      name: 'app',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Html = renderToStaticMarkup(createElement(BackupVolumesDialog, {
      container,
      onCancel: vi.fn(),
      onSave: vi.fn(async () => undefined),
    }));

    expect(html).toContain('Backup volumes for app');

    expect(html).toContain('Outpost copies the volumes you choose while the container is stopped and puts them back as they were if an update rolls back. Paths in the io.cbnventures.outpost.backup-volumes label are always included. Host folders are never backed up.');

    for (const expected of [
      {
        path: '/config',
        checked: true,
        disabled: true,
        note: 'Volume app-config · Set by label',
      },
      {
        path: '/data',
        checked: true,
        disabled: false,
        note: 'Volume app-data',
      },
      {
        path: '/logs',
        checked: false,
        disabled: false,
        note: 'Volume app-logs',
      },
      {
        path: '/media',
        checked: false,
        disabled: true,
        note: 'Host folder · can&#x27;t be backed up',
      },
      {
        path: '/cache',
        checked: true,
        disabled: false,
        note: 'Volume shared-cache · Also used by worker. Clear this to save.',
      },
    ]) {
      const rowClass: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_RowClass = (expected['path'] === '/media') ? 'check-row check-row-unavailable' : 'check-row';
      const row: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Row = (html.split(`<label aria-label="${expected['path']}" class="${rowClass}">`)[1] ?? '').split('</label>')[0] ?? '';
      const input: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_Input = row.split('/>')[0] ?? '';
      const noteId: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_ListsEachMountWithAVisibleReason_NoteId = (input.split('aria-describedby="')[1] ?? '').split('"')[0] ?? '';

      expect(input).toContain('type="checkbox"');

      expect(input.includes('checked=""')).toBe(expected['checked']);

      expect(input.includes('disabled=""')).toBe(expected['disabled']);

      expect(row).toContain(`<strong>${expected['path']}</strong><small id="${noteId}">${expected['note']}</small>`);
    }

    return;
  });

  it('keeps a saved path that is no longer mounted checked so it can be cleared', () => {
    const container: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Container = {
      backupVolumeMounts: [{
        eligible: false,
        path: '/old-data',
        reason: 'No longer mounted',
        selected: true,
        source: 'setting',
      }],
      backupVolumes: ['/old-data'],
      fullId: 'a'.repeat(64),
      id: 'aaaaaaaaaaaa',
      image: 'example/app:latest',
      managed: true,
      monitorOnly: false,
      name: 'app',
      note: 'Managed',
      self: false,
      state: 'running',
    };
    const html: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Html = renderToStaticMarkup(createElement(BackupVolumesDialog, {
      container,
      onCancel: vi.fn(),
      onSave: vi.fn(async () => undefined),
    }));
    const row: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Row = (html.split('<label aria-label="/old-data" class="check-row">')[1] ?? '').split('</label>')[0] ?? '';
    const input: Tests_Web_BackupVolumesDialog_BackupVolumesDialog_KeepsASavedPathThatIsNoLongerMountedCheckedSoItCanBeCleared_Input = row.split('/>')[0] ?? '';

    expect(html).not.toContain('This container has no mounts.');

    expect(input).toContain('checked=""');

    expect(input).not.toContain('disabled=""');

    expect(row).toContain('<strong>/old-data</strong>');

    expect(row).toContain('>No longer mounted. Clear this to save.</small>');

    return;
  });

  return;
});

/**
 * Backup Volumes Dialog - Describe Backup Volume Row.
 *
 * Checks each row's checkbox state and note as paths are cleared, so a
 * cleared path can be checked again until the dialog is saved.
 *
 * @since 1.3.0
 */
describe('describeBackupVolumeRow', () => {
  it('keeps a cleared path enabled and explains label paths', () => {
    const staleMount: Tests_Web_BackupVolumesDialog_DescribeBackupVolumeRow_KeepsAClearedPathEnabledAndExplainsLabelPaths_Mount = {
      eligible: false,
      path: '/cache',
      reason: 'Also used by worker',
      selected: true,
      source: 'setting',
      volumeName: 'shared-cache',
    };

    expect(describeBackupVolumeRow(staleMount, ['/cache'], false)).toStrictEqual({
      checked: true,
      disabled: false,
      note: 'Volume shared-cache · Also used by worker. Clear this to save.',
      unavailable: false,
    });

    expect(describeBackupVolumeRow(staleMount, [], false)).toStrictEqual({
      checked: false,
      disabled: false,
      note: 'Volume shared-cache · Also used by worker. Cleared. Save to remove it.',
      unavailable: false,
    });

    expect(describeBackupVolumeRow(staleMount, [], true)).toStrictEqual({
      checked: false,
      disabled: true,
      note: 'Volume shared-cache · Also used by worker. Cleared. Save to remove it.',
      unavailable: false,
    });

    expect(describeBackupVolumeRow({
      eligible: false,
      path: '/config',
      reason: 'Read-only',
      selected: true,
      source: 'label',
      volumeName: 'app-config',
    }, [], false)).toStrictEqual({
      checked: true,
      disabled: true,
      note: 'Volume app-config · Set by label · Read-only. Remove it from the label to allow updates.',
      unavailable: false,
    });

    expect(describeBackupVolumeRow({
      eligible: false,
      path: '/media',
      reason: 'Host folder, never backed up',
      selected: false,
    }, [], false)).toStrictEqual({
      checked: false,
      disabled: true,
      note: 'Host folder · can\'t be backed up',
      unavailable: true,
    });

    expect(describeBackupVolumeRow({
      eligible: false,
      path: '/x',
      reason: 'Not mounted',
      selected: true,
      source: 'label',
    }, [], false)).toStrictEqual({
      checked: true,
      disabled: true,
      note: 'Set by label · Not mounted. Remove it from the label to allow updates.',
      unavailable: false,
    });

    return;
  });

  return;
});
