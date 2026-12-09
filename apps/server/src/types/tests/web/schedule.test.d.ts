import type {
  Web_Schedule_BuildSchedule_Returns,
  Web_Schedule_DescribeSchedule_Returns,
  Web_Schedule_NextRun_Returns,
  Web_Schedule_ParseSchedule_Returns,
} from '../../web/schedule.d.ts';

/**
 * Schedule - Build Schedule - Writes Each Simple Frequency As Six Field Cron.
 *
 * @since 1.2.4
 */
export type Tests_Web_Schedule_BuildSchedule_WritesEachSimpleFrequencyAsSixFieldCron_Weekly = Web_Schedule_BuildSchedule_Returns;

/**
 * Schedule - Describe Schedule - Names The Days And Time In Plain Words.
 *
 * @since 1.2.4
 */
export type Tests_Web_Schedule_DescribeSchedule_NamesTheDaysAndTimeInPlainWords_Weekdays = Web_Schedule_DescribeSchedule_Returns;

/**
 * Schedule - Next Run - Shows The Next Run Or Nothing When There Is None.
 *
 * @since 1.2.4
 */
export type Tests_Web_Schedule_NextRun_ShowsTheNextRunOrNothingWhenThereIsNone_Daily = Web_Schedule_NextRun_Returns;

/**
 * Schedule - Parse Schedule - Reads Simple Schedules And Falls Back To Custom.
 *
 * @since 1.2.4
 */
export type Tests_Web_Schedule_ParseSchedule_ReadsSimpleSchedulesAndFallsBackToCustom_Hourly = Web_Schedule_ParseSchedule_Returns;
