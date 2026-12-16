import {
  useId,
  useState,
} from 'react';

import { ConfirmDialog } from '@/web/confirm-dialog.tsx';
import { backupVolumeReasonSuffixPattern } from '@/web/regex.js';

import type {
  Web_BackupVolumesDialog_BackupVolumesDialog_Busy,
  Web_BackupVolumesDialog_BackupVolumesDialog_BusyState,
  Web_BackupVolumesDialog_BackupVolumesDialog_Chosen,
  Web_BackupVolumesDialog_BackupVolumesDialog_ChosenState,
  Web_BackupVolumesDialog_BackupVolumesDialog_Container,
  Web_BackupVolumesDialog_BackupVolumesDialog_Error,
  Web_BackupVolumesDialog_BackupVolumesDialog_ErrorState,
  Web_BackupVolumesDialog_BackupVolumesDialog_IdPrefix,
  Web_BackupVolumesDialog_BackupVolumesDialog_Mounts,
  Web_BackupVolumesDialog_BackupVolumesDialog_NoteId,
  Web_BackupVolumesDialog_BackupVolumesDialog_OnCancel,
  Web_BackupVolumesDialog_BackupVolumesDialog_OnSave,
  Web_BackupVolumesDialog_BackupVolumesDialog_Returns,
  Web_BackupVolumesDialog_BackupVolumesDialog_Row,
  Web_BackupVolumesDialog_BackupVolumesDialog_Save,
  Web_BackupVolumesDialog_BackupVolumesDialog_Save_Returns,
  Web_BackupVolumesDialog_BackupVolumesDialog_SetBusy,
  Web_BackupVolumesDialog_BackupVolumesDialog_SetChosen,
  Web_BackupVolumesDialog_BackupVolumesDialog_SetError,
  Web_BackupVolumesDialog_BackupVolumesDialog_Toggle,
  Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Checked,
  Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Path,
  Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Returns,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Busy,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Checked,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Chosen,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Locked,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Mount,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_NoteParts,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Reason,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Returns,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_ShownReason,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_StaleChoice,
  Web_BackupVolumesDialog_DescribeBackupVolumeRow_Unavailable,
} from '@/types/web/backup-volumes-dialog.d.ts';
import type { Web_Components_BackupVolumesDialog_Props } from '@/types/web/components.d.ts';

/**
 * Backup Volumes Dialog - Describe Backup Volume Row.
 *
 * Works out one mount's checkbox and note. A saved path that can't be backed
 * up stays enabled after it is cleared, so it can be checked again until saved.
 * A mount that can't be chosen is dimmed and says so.
 *
 * @param {Web_BackupVolumesDialog_DescribeBackupVolumeRow_Mount}  mount  - Mount.
 * @param {Web_BackupVolumesDialog_DescribeBackupVolumeRow_Chosen} chosen - Chosen.
 * @param {Web_BackupVolumesDialog_DescribeBackupVolumeRow_Busy}   busy   - Busy.
 *
 * @returns {Web_BackupVolumesDialog_DescribeBackupVolumeRow_Returns}
 *
 * @since 1.3.0
 */
export const describeBackupVolumeRow = (mount: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Mount, chosen: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Chosen, busy: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Busy): Web_BackupVolumesDialog_DescribeBackupVolumeRow_Returns => {
  const locked: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Locked = mount['source'] === 'label';
  const checked: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Checked = locked === true || chosen.includes(mount['path']) === true;
  const staleChoice: Web_BackupVolumesDialog_DescribeBackupVolumeRow_StaleChoice = (
    mount['reason'] !== undefined
    && mount['selected'] === true
    && locked === false
  );
  const unavailable: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Unavailable = (
    mount['eligible'] === false
    && checked === false
    && staleChoice === false
  );
  const reason: Web_BackupVolumesDialog_DescribeBackupVolumeRow_Reason = mount['reason'] ?? '';

  // A dimmed row already ends with "can't be backed up", so its reason drops a matching "never backed up" or "not a Docker volume".
  const shownReason: Web_BackupVolumesDialog_DescribeBackupVolumeRow_ShownReason = (unavailable === true) ? reason.replace(new RegExp(backupVolumeReasonSuffixPattern, 'u'), '') : reason;
  const noteParts: Web_BackupVolumesDialog_DescribeBackupVolumeRow_NoteParts = [
    ...((mount['volumeName'] !== undefined) ? [`Volume ${mount['volumeName']}`] : []),
    ...((locked === true) ? ['Set by label'] : []),
    ...((locked === true && mount['reason'] !== undefined) ? [`${reason}. Remove it from the label to allow updates.`] : []),
    ...((staleChoice === true && checked === true) ? [`${reason}. Clear this to save.`] : []),
    ...((staleChoice === true && checked === false) ? [`${reason}. Cleared. Save to remove it.`] : []),
    ...((mount['reason'] !== undefined && mount['selected'] === false) ? [shownReason] : []),
    ...((unavailable === true) ? ['can\'t be backed up'] : []),
  ];

  return {
    checked,
    disabled: (
      busy === true
      || locked === true
      || unavailable === true
    ),
    note: noteParts.join(' · '),
    unavailable,
  };
};

/**
 * Backup Volumes Dialog - Backup Volumes Dialog.
 *
 * Lets an administrator choose which of a container's Docker volumes Outpost
 * backs up before an update. Each mount is a labelled checkbox; label paths
 * stay checked and locked, and every mount that can't be chosen says why.
 *
 * @param {Web_Components_BackupVolumesDialog_Props} props - Props.
 *
 * @returns {Web_BackupVolumesDialog_BackupVolumesDialog_Returns}
 *
 * @since 1.3.0
 */
export const BackupVolumesDialog = (props: Web_Components_BackupVolumesDialog_Props): Web_BackupVolumesDialog_BackupVolumesDialog_Returns => {
  const container: Web_BackupVolumesDialog_BackupVolumesDialog_Container = props['container'];
  const onCancel: Web_BackupVolumesDialog_BackupVolumesDialog_OnCancel = props['onCancel'];
  const onSave: Web_BackupVolumesDialog_BackupVolumesDialog_OnSave = props['onSave'];
  const mounts: Web_BackupVolumesDialog_BackupVolumesDialog_Mounts = container['backupVolumeMounts'] ?? [];
  const idPrefix: Web_BackupVolumesDialog_BackupVolumesDialog_IdPrefix = useId();
  const chosenState: Web_BackupVolumesDialog_BackupVolumesDialog_ChosenState = useState<Web_BackupVolumesDialog_BackupVolumesDialog_Chosen>(mounts.filter((mount) => mount['source'] === 'setting').map((mount) => mount['path']));
  const chosen: Web_BackupVolumesDialog_BackupVolumesDialog_Chosen = chosenState[0];
  const setChosen: Web_BackupVolumesDialog_BackupVolumesDialog_SetChosen = chosenState[1];
  const busyState: Web_BackupVolumesDialog_BackupVolumesDialog_BusyState = useState<Web_BackupVolumesDialog_BackupVolumesDialog_Busy>(false);
  const busy: Web_BackupVolumesDialog_BackupVolumesDialog_Busy = busyState[0];
  const setBusy: Web_BackupVolumesDialog_BackupVolumesDialog_SetBusy = busyState[1];
  const errorState: Web_BackupVolumesDialog_BackupVolumesDialog_ErrorState = useState<Web_BackupVolumesDialog_BackupVolumesDialog_Error>('');
  const error: Web_BackupVolumesDialog_BackupVolumesDialog_Error = errorState[0];
  const setError: Web_BackupVolumesDialog_BackupVolumesDialog_SetError = errorState[1];

  /**
   * Backup Volumes Dialog - Toggle.
   *
   * Adds or removes one path from the paths chosen in this dialog and clears
   * an earlier save error, which may no longer apply. Paths the label sets
   * never pass through here.
   *
   * @param {Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Path}    path    - Path.
   * @param {Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Checked} checked - Checked.
   *
   * @returns {Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Returns}
   *
   * @since 1.3.0
   */
  const toggle: Web_BackupVolumesDialog_BackupVolumesDialog_Toggle = (path: Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Path, checked: Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Checked): Web_BackupVolumesDialog_BackupVolumesDialog_Toggle_Returns => {
    setChosen((current) => ((checked === true) ? [
      ...current.filter((candidate) => candidate !== path),
      path,
    ] : current.filter((candidate) => candidate !== path)));

    setError('');

    return;
  };

  /**
   * Backup Volumes Dialog - Save.
   *
   * Sends the chosen paths to be saved.
   * A refusal from the server stays in the dialog.
   *
   * @returns {Web_BackupVolumesDialog_BackupVolumesDialog_Save_Returns}
   *
   * @since 1.3.0
   */
  const save: Web_BackupVolumesDialog_BackupVolumesDialog_Save = async (): Web_BackupVolumesDialog_BackupVolumesDialog_Save_Returns => {
    setBusy(true);
    setError('');

    try {
      await onSave(chosen);
    } catch (caughtError) {
      setError((caughtError instanceof Error) ? caughtError.message : 'The backup volumes could not be saved.');
    } finally {
      setBusy(false);
    }

    return;
  };

  return (
    <ConfirmDialog
      busy={busy}
      busyLabel="Saving…"
      confirmLabel="Save"
      error={error}
      message="Outpost copies the volumes you choose while the container is stopped and puts them back as they were if an update rolls back. Paths in the io.cbnventures.outpost.backup-volumes label are always included. Host folders are never backed up."
      onCancel={onCancel}
      onConfirm={() => {
        void save();

        return;
      }}
      open
      title={`Backup volumes for ${container['name']}`}
      tone="primary"
    >
      {(mounts.length === 0) ? (
        <p className="container-note">This container has no mounts.</p>
      ) : (
        <div aria-label={`Mounts of ${container['name']}`} className="backup-volume-list" role="group">
          {mounts.map((mount, index) => {
            const row: Web_BackupVolumesDialog_BackupVolumesDialog_Row = describeBackupVolumeRow(mount, chosen, busy);
            const noteId: Web_BackupVolumesDialog_BackupVolumesDialog_NoteId = `${idPrefix}-mount-${String(index)}`;

            return (
              <label aria-label={mount['path']} className={(row['unavailable'] === true) ? 'check-row check-row-unavailable' : 'check-row'} key={mount['path']}>
                <input
                  aria-describedby={noteId}
                  checked={row['checked']}
                  disabled={row['disabled']}
                  onChange={(event) => toggle(mount['path'], event.currentTarget.checked)}
                  type="checkbox"
                />
                <span>
                  <strong>{mount['path']}</strong>
                  <small id={noteId}>{row['note']}</small>
                </span>
              </label>
            );
          })}
        </div>
      )}
    </ConfirmDialog>
  );
};
