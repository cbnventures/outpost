import type { Web_BackupComponents_ImportProgressJob } from '@/types/web/backup-components.d.ts';
import type { Web_Backup_ViewStep } from '@/types/web/backup.d.ts';

/**
 * Backup Wizard Steps - Import Wizard Position.
 *
 * @since 1.3.0
 */
export type Web_BackupWizardSteps_ImportWizardPosition_Step = Web_Backup_ViewStep;

export type Web_BackupWizardSteps_ImportWizardPosition_JobStatus = Web_BackupComponents_ImportProgressJob['status'];

export type Web_BackupWizardSteps_ImportWizardPosition_Returns_CurrentStep = string;

export type Web_BackupWizardSteps_ImportWizardPosition_Returns_FocusKey = string;

export type Web_BackupWizardSteps_ImportWizardPosition_Returns = {
  currentStep: Web_BackupWizardSteps_ImportWizardPosition_Returns_CurrentStep;
  focusKey: Web_BackupWizardSteps_ImportWizardPosition_Returns_FocusKey;
};

export type Web_BackupWizardSteps_ImportWizardPosition_Finished = boolean;

/**
 * Backup Wizard Steps - Import Wizard Chrome.
 *
 * @since 1.3.0
 */
export type Web_BackupWizardSteps_ImportWizardChrome_Step = Web_Backup_ViewStep;

export type Web_BackupWizardSteps_ImportWizardChrome_JobStatus = Web_BackupComponents_ImportProgressJob['status'] | undefined;

export type Web_BackupWizardSteps_ImportWizardChrome_Busy = boolean;

export type Web_BackupWizardSteps_ImportWizardChrome_Returns_Busy = boolean;

export type Web_BackupWizardSteps_ImportWizardChrome_Returns_Description = string;

export type Web_BackupWizardSteps_ImportWizardChrome_Returns = {
  busy: Web_BackupWizardSteps_ImportWizardChrome_Returns_Busy;
  description: Web_BackupWizardSteps_ImportWizardChrome_Returns_Description;
};

export type Web_BackupWizardSteps_ImportWizardChrome_Running = boolean;
