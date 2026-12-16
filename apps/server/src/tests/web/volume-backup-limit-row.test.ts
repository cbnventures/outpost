import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  describe,
  expect,
  it,
} from 'vitest';

import { VolumeBackupLimitRow } from '@/web/volume-backup-limit-row.tsx';

import type {
  Tests_Web_VolumeBackupLimitRow_VolumeBackupLimitRow_LinksTheHintAndTheErrorToTheInput_InvalidHtml,
  Tests_Web_VolumeBackupLimitRow_VolumeBackupLimitRow_LinksTheHintAndTheErrorToTheInput_ValidHtml,
} from '@/types/tests/web/volume-backup-limit-row.test.d.ts';

/**
 * Volume Backup Limit Row - Volume Backup Limit Row.
 *
 * Checks that screen readers hear the limit's hint, and its error when the
 * saved value was refused, when the number field gets focus.
 *
 * @since 1.3.0
 */
describe('VolumeBackupLimitRow', () => {
  it('links the hint and the error to the input', () => {
    const validHtml: Tests_Web_VolumeBackupLimitRow_VolumeBackupLimitRow_LinksTheHintAndTheErrorToTheInput_ValidHtml = renderToStaticMarkup(createElement(VolumeBackupLimitRow, {
      issue: '',
      onChange: () => undefined,
      value: 512,
    }));
    const invalidHtml: Tests_Web_VolumeBackupLimitRow_VolumeBackupLimitRow_LinksTheHintAndTheErrorToTheInput_InvalidHtml = renderToStaticMarkup(createElement(VolumeBackupLimitRow, {
      issue: 'Use at most 1,048,576 MiB (1 TiB).',
      onChange: () => undefined,
      value: 2000000,
    }));

    expect(validHtml).toContain('<p id="settings-volume-backup-limit-hint">Largest total size of the volume copies Outpost makes before updating a container with backup volumes (chosen on the Containers page or with the label). If they&#x27;re bigger, Outpost skips the update. The disk needs this much free space plus 10% or 1 GiB, whichever is larger. Up to 1,048,576 MiB (1 TiB).</p>');

    expect(validHtml).toContain('aria-describedby="settings-volume-backup-limit-hint"');

    expect(validHtml).toContain('aria-invalid="false"');

    expect(validHtml).not.toContain('settings-volume-backup-limit-error');

    expect(invalidHtml).toContain('<p class="field-error" id="settings-volume-backup-limit-error">Use at most 1,048,576 MiB (1 TiB).</p>');

    expect(invalidHtml).toContain('aria-describedby="settings-volume-backup-limit-hint settings-volume-backup-limit-error"');

    expect(invalidHtml).toContain('aria-invalid="true"');

    return;
  });

  return;
});
