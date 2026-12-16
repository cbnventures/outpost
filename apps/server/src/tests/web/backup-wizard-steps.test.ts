import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  importWizardChrome,
  importWizardPosition,
} from '@/web/backup-wizard-steps.ts';

/**
 * Backup Wizard Steps - Import Wizard Position.
 *
 * Checks that Confirm shares the Review chip but has its own focus key, and
 * that a finished import gets a new one, so focus moves to Password or Done.
 *
 * @since 1.3.0
 */
describe('importWizardPosition', () => {
  it('gives every step its own focus key while Confirm shows the Review chip', () => {
    expect(importWizardPosition('review')).toStrictEqual({
      currentStep: 'review',
      focusKey: 'review',
    });

    expect(importWizardPosition('confirm')).toStrictEqual({
      currentStep: 'review',
      focusKey: 'confirm',
    });

    expect(importWizardPosition('importing', 'running')).toStrictEqual({
      currentStep: 'importing',
      focusKey: 'importing',
    });

    expect(importWizardPosition('importing', 'completed')).toStrictEqual({
      currentStep: 'importing',
      focusKey: 'importing-finished',
    });

    expect(importWizardPosition('importing', 'failed')).toStrictEqual({
      currentStep: 'importing',
      focusKey: 'importing-finished',
    });

    return;
  });

  return;
});

/**
 * Backup Wizard Steps - Import Wizard Chrome.
 *
 * Checks that a running import can be closed into the background, and that
 * only a running one says so under the title.
 *
 * @since 1.3.0
 */
describe('importWizardChrome', () => {
  it('keeps close working while importing and drops the background line once finished', () => {
    expect(importWizardChrome('review', undefined, true)).toStrictEqual({
      busy: true,
      description: 'Bring settings into this Outpost.',
    });

    expect(importWizardChrome('importing', 'running', true)).toStrictEqual({
      busy: false,
      description: 'You can close this dialog without stopping the import.',
    });

    expect(importWizardChrome('importing', 'completed', false)).toStrictEqual({
      busy: false,
      description: 'Bring settings into this Outpost.',
    });

    expect(importWizardChrome('importing', 'failed', false)).toStrictEqual({
      busy: false,
      description: 'Bring settings into this Outpost.',
    });

    return;
  });

  return;
});
