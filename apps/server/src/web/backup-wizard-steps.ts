import type {
  Web_BackupWizardSteps_ImportWizardChrome_Busy,
  Web_BackupWizardSteps_ImportWizardChrome_JobStatus,
  Web_BackupWizardSteps_ImportWizardChrome_Returns,
  Web_BackupWizardSteps_ImportWizardChrome_Running,
  Web_BackupWizardSteps_ImportWizardChrome_Step,
  Web_BackupWizardSteps_ImportWizardPosition_Finished,
  Web_BackupWizardSteps_ImportWizardPosition_JobStatus,
  Web_BackupWizardSteps_ImportWizardPosition_Returns,
  Web_BackupWizardSteps_ImportWizardPosition_Step,
} from '@/types/web/backup-wizard-steps.d.ts';

/**
 * Backup Wizard Steps - Import Wizard Position.
 *
 * Picks the step chip to highlight and the key that moves focus. Confirm
 * shows the Review chip with its own key, and a finished import gets a new
 * one, so focus moves to Password or Done instead of a control that is gone.
 *
 * @param {Web_BackupWizardSteps_ImportWizardPosition_Step}      step        - Step.
 * @param {Web_BackupWizardSteps_ImportWizardPosition_JobStatus} [jobStatus] - Job status.
 *
 * @returns {Web_BackupWizardSteps_ImportWizardPosition_Returns}
 *
 * @since 1.3.0
 */
export const importWizardPosition = (step: Web_BackupWizardSteps_ImportWizardPosition_Step, jobStatus?: Web_BackupWizardSteps_ImportWizardPosition_JobStatus): Web_BackupWizardSteps_ImportWizardPosition_Returns => {
  const finished: Web_BackupWizardSteps_ImportWizardPosition_Finished = (
    step === 'importing'
    && (
      jobStatus === 'completed'
      || jobStatus === 'failed'
    )
  );

  return {
    currentStep: (step === 'confirm') ? 'review' : step,
    focusKey: (finished === true) ? 'importing-finished' : step,
  };
};

/**
 * Backup Wizard Steps - Import Wizard Chrome.
 *
 * Picks the line under the import title and whether close is locked. Close
 * and Escape keep a running import going in the background, so they stay on.
 *
 * @param {Web_BackupWizardSteps_ImportWizardChrome_Step}      step      - Step.
 * @param {Web_BackupWizardSteps_ImportWizardChrome_JobStatus} jobStatus - Job status.
 * @param {Web_BackupWizardSteps_ImportWizardChrome_Busy}      busy      - Busy.
 *
 * @returns {Web_BackupWizardSteps_ImportWizardChrome_Returns}
 *
 * @since 1.3.0
 */
export const importWizardChrome = (step: Web_BackupWizardSteps_ImportWizardChrome_Step, jobStatus: Web_BackupWizardSteps_ImportWizardChrome_JobStatus, busy: Web_BackupWizardSteps_ImportWizardChrome_Busy): Web_BackupWizardSteps_ImportWizardChrome_Returns => {
  const running: Web_BackupWizardSteps_ImportWizardChrome_Running = step === 'importing' && jobStatus === 'running';

  return {
    busy: busy === true && step !== 'importing',
    description: (running === true) ? 'You can close this dialog without stopping the import.' : 'Bring settings into this Outpost.',
  };
};
