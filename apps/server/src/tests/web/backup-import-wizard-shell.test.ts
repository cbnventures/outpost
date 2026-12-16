import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { BackupImportWizardShell } from '@/web/backup-import-wizard-shell.tsx';

import type {
  Tests_Web_BackupImportWizardShell_BackupImportWizardShell_LetsKeyboardUsersFocusAndScrollTheStepBody_Html,
  Tests_Web_BackupImportWizardShell_BackupImportWizardShell_OpensEachStepOnNextInsteadOfBack_Html,
} from '@/types/tests/web/backup-import-wizard-shell.test.d.ts';

/**
 * Backup Import Wizard Shell - Backup Import Wizard Shell.
 *
 * Checks that the scrolling step body is a named region that Tab reaches,
 * so the dialog's focus trap counts it like any other control.
 *
 * @since 1.3.0
 */
describe('BackupImportWizardShell', () => {
  it('lets keyboard users focus and scroll the step body', () => {
    const html: Tests_Web_BackupImportWizardShell_BackupImportWizardShell_LetsKeyboardUsersFocusAndScrollTheStepBody_Html = renderToStaticMarkup(createElement(BackupImportWizardShell, {
      currentStep: 'review',
      description: 'Bring settings from a backup file.',
      onBack: vi.fn(),
      onClose: vi.fn(),
      onNext: vi.fn(),
      open: true,
      steps: [
        {
          id: 'file',
          label: 'File',
        },
        {
          id: 'review',
          label: 'Review',
        },
      ],
      title: 'Import a backup',
    }, 'Step content'));

    expect(html).toContain('<div aria-label="Step details" class="backup-wizard-body" role="region" tabindex="0">Step content</div>');

    return;
  });

  it('opens each step on Next instead of Back', () => {
    const html: Tests_Web_BackupImportWizardShell_BackupImportWizardShell_OpensEachStepOnNextInsteadOfBack_Html = renderToStaticMarkup(createElement(BackupImportWizardShell, {
      currentStep: 'review',
      description: 'Bring settings from a backup file.',
      nextLabel: 'Import',
      onBack: vi.fn(),
      onClose: vi.fn(),
      onNext: vi.fn(),
      open: true,
      steps: [{
        id: 'review',
        label: 'Review',
      }],
      title: 'Import a backup',
    }, 'Step content'));

    expect(html).toContain('<button class="button button-primary" data-dialog-initial-focus="" type="button"><span>Import</span></button>');

    expect(html).toContain('<button class="button button-secondary" type="button"><span>Back</span></button>');

    return;
  });

  return;
});
