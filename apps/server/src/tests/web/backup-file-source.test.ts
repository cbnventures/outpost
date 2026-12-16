import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { BackupFileSource } from '@/web/backup-file-source.tsx';

import type { Tests_Web_BackupFileSource_BackupFileSource_GivesTheFileInputAnAccessibleName_Markup } from '@/types/tests/web/backup-file-source.test.d.ts';

/**
 * Backup File Source - Backup File Source.
 *
 * Verifies the hidden file input has a screen-reader accessible name.
 *
 * @since 1.3.0
 */
describe('BackupFileSource', () => {
  it('gives the file input an accessible name', () => {
    const markup: Tests_Web_BackupFileSource_BackupFileSource_GivesTheFileInputAnAccessibleName_Markup = renderToStaticMarkup(createElement(BackupFileSource, {
      busy: false,
      description: 'Restore from a JSON export.',
      fileName: '',
      label: 'Outpost export file',
      name: 'backup-source',
      onFileChange: vi.fn(),
      onSelect: vi.fn(),
      selected: true,
    }));

    expect(markup).toContain('aria-label="Choose an Outpost export file"');

    return;
  });

  return;
});
