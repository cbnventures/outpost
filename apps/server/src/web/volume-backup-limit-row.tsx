import { VOLUME_BACKUP_MAX_MIB_CEILING } from '@/web/limits.ts';

import type { Web_Components_VolumeBackupLimitRow_Props } from '@/types/web/components.d.ts';
import type {
  Web_VolumeBackupLimitRow_VolumeBackupLimitRow_DescribedBy,
  Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Issue,
  Web_VolumeBackupLimitRow_VolumeBackupLimitRow_OnChange,
  Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Returns,
  Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Value,
} from '@/types/web/volume-backup-limit-row.d.ts';

/**
 * Volume Backup Limit Row - Volume Backup Limit Row.
 *
 * The volume backup limit field. Its hint, and its error after a refused
 * save, are linked to the input so screen readers read them on focus.
 *
 * @param {Web_Components_VolumeBackupLimitRow_Props} props - Props.
 *
 * @returns {Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Returns}
 *
 * @since 1.3.0
 */
export const VolumeBackupLimitRow = (props: Web_Components_VolumeBackupLimitRow_Props): Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Returns => {
  const issue: Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Issue = props['issue'];
  const onChange: Web_VolumeBackupLimitRow_VolumeBackupLimitRow_OnChange = props['onChange'];
  const value: Web_VolumeBackupLimitRow_VolumeBackupLimitRow_Value = props['value'];
  const describedBy: Web_VolumeBackupLimitRow_VolumeBackupLimitRow_DescribedBy = (issue === '') ? 'settings-volume-backup-limit-hint' : 'settings-volume-backup-limit-hint settings-volume-backup-limit-error';

  return (
    <div className="setting-row">
      <div className="setting-copy">
        <div className="setting-title">
          <span>Volume backup limit</span>
        </div>
        <p id="settings-volume-backup-limit-hint">
          {`Largest total size of the volume copies Outpost makes before updating a container with backup volumes (chosen on the Containers page or with the label). If they're bigger, Outpost skips the update. The disk needs this much free space plus 10% or 1 GiB, whichever is larger. Up to ${VOLUME_BACKUP_MAX_MIB_CEILING.toLocaleString('en-US')} MiB (1 TiB).`}
        </p>
        {(issue === '') ? null : <p className="field-error" id="settings-volume-backup-limit-error">{issue}</p>}
      </div>
      <div className="setting-control">
        <input
          aria-describedby={describedBy}
          aria-invalid={issue !== ''}
          aria-label="Volume backup limit in mebibytes"
          className="setting-input setting-input-number"
          inputMode="numeric"
          max={VOLUME_BACKUP_MAX_MIB_CEILING}
          min="1"
          onChange={(event) => onChange(Number(event.currentTarget.value))}
          type="number"
          value={value}
        />
        <span className="setting-unit">MiB</span>
      </div>
    </div>
  );
};
