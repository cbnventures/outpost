import type {
  Web_Api_Overview,
  Web_Api_Report,
  Web_Api_Result,
} from '../../web/api.d.ts';
import type { Web_Components_SchedulerStatus } from '../../web/components.d.ts';

/**
 * Labels.
 *
 * @since 1.1.0
 */
export type Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_CheckOverview = Web_Api_Overview;

export type Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_UpdateOverview = Web_Api_Overview;

export type Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_CheckStatus = Web_Components_SchedulerStatus;

export type Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_UpdateStatus = Web_Components_SchedulerStatus;

/**
 * Labels.
 *
 * @since 1.2.4
 */
export type Tests_Web_Labels_DescribeScheduler_ReportsLoadingDockerTroubleAndTheNextRun_Overview = Web_Api_Overview;

export type Tests_Web_Labels_DescribeScheduler_ReportsLoadingDockerTroubleAndTheNextRun_Status = Web_Components_SchedulerStatus;

/**
 * Labels.
 *
 * @since 1.1.0
 */
export type Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Overview = Web_Api_Overview;

export type Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Status = Web_Components_SchedulerStatus;

/**
 * Labels.
 *
 * @since 1.2.4
 */
export type Tests_Web_Labels_ResultCounts_TalliesResultsAndSpotsFailures_Results = Web_Api_Result[];

export type Tests_Web_Labels_ResultCounts_TalliesResultsAndSpotsFailures_Report = Web_Api_Report;
