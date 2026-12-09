import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  buildSchedule,
  describeSchedule,
  nextRun,
  parseSchedule,
} from '@/web/schedule.ts';

import type {
  Tests_Web_Schedule_BuildSchedule_WritesEachSimpleFrequencyAsSixFieldCron_Weekly,
  Tests_Web_Schedule_DescribeSchedule_NamesTheDaysAndTimeInPlainWords_Weekdays,
  Tests_Web_Schedule_NextRun_ShowsTheNextRunOrNothingWhenThereIsNone_Daily,
  Tests_Web_Schedule_ParseSchedule_ReadsSimpleSchedulesAndFallsBackToCustom_Hourly,
} from '@/types/tests/web/schedule.test.d.ts';

/**
 * Schedule - Parse Schedule.
 *
 * Checks which cron expressions the schedule picker can show as a simple
 * choice and which ones fall back to the custom editor.
 *
 * @since 1.2.4
 */
describe('parseSchedule', () => {
  it('reads simple schedules and falls back to custom', () => {
    const hourly: Tests_Web_Schedule_ParseSchedule_ReadsSimpleSchedulesAndFallsBackToCustom_Hourly = parseSchedule(' 0 * * * * ');

    expect(hourly).toStrictEqual({
      days: [1],
      frequency: 'hourly',
      interval: 6,
      time: '04:00',
    });

    expect(parseSchedule('0 0 */4 * * *')).toMatchObject({
      frequency: 'hours',
      interval: 4,
    });

    expect(parseSchedule('0 30 4 * * *')).toMatchObject({
      frequency: 'daily',
      time: '04:30',
    });

    expect(parseSchedule('0 15 7 * * 3,7,1,0')).toStrictEqual({
      days: [
        0,
        1,
        3,
      ],
      frequency: 'weekly',
      interval: 6,
      time: '07:15',
    });

    expect(parseSchedule('0 15 7 * * MON')).toMatchObject({
      frequency: 'custom',
      time: '07:15',
    });

    for (const cron of [
      '0 0 */5 * * *',
      '0 0 4 1 * *',
      '30 0 4 * * *',
      '0 60 4 * * *',
      '0 0 24 * * *',
      '0 0 4 * *',
      '0 0 4',
    ]) {
      expect(parseSchedule(cron)).toStrictEqual({
        days: [1],
        frequency: 'custom',
        interval: 6,
        time: '04:00',
      });
    }

    return;
  });

  return;
});

/**
 * Schedule - Build Schedule.
 *
 * Checks the cron expression saved for each simple choice in the schedule
 * picker.
 *
 * @since 1.2.4
 */
describe('buildSchedule', () => {
  it('writes each simple frequency as six field cron', () => {
    const weekly: Tests_Web_Schedule_BuildSchedule_WritesEachSimpleFrequencyAsSixFieldCron_Weekly = buildSchedule({
      days: [
        5,
        1,
      ],
      frequency: 'weekly',
      interval: 6,
      time: '08:05',
    });

    expect(weekly).toBe('0 5 8 * * 1,5');

    expect(buildSchedule({
      days: [1],
      frequency: 'hourly',
      interval: 6,
      time: '08:05',
    })).toBe('0 0 * * * *');

    expect(buildSchedule({
      days: [1],
      frequency: 'hours',
      interval: 12,
      time: '08:05',
    })).toBe('0 0 */12 * * *');

    expect(buildSchedule({
      days: [1],
      frequency: 'daily',
      interval: 6,
      time: '9',
    })).toBe('0 0 9 * * *');

    return;
  });

  return;
});

/**
 * Schedule - Describe Schedule.
 *
 * Checks the sentence shown under a container's schedule for every kind of
 * schedule.
 *
 * @since 1.2.4
 */
describe('describeSchedule', () => {
  it('names the days and time in plain words', () => {
    const weekdays: Tests_Web_Schedule_DescribeSchedule_NamesTheDaysAndTimeInPlainWords_Weekdays = describeSchedule('0 0 9 * * 1,2,3,4,5', 'UTC');

    expect(weekdays).toBe('Every weekday at 09:00 (UTC)');

    expect(describeSchedule('0 0 * * * *', 'UTC')).toBe('Every hour');

    expect(describeSchedule('0 0 */3 * * *', 'UTC')).toBe('Every 3 hours');

    expect(describeSchedule('*/5 * * * * *', 'America/New_York')).toBe('Custom schedule (America/New_York)');

    expect(describeSchedule('0 30 4 * * *', 'UTC')).toBe('Every day at 04:30 (UTC)');

    expect(describeSchedule('0 0 9 * * 1', 'UTC')).toBe('Every Monday at 09:00 (UTC)');

    expect(describeSchedule('0 0 9 * * 0,6', 'UTC')).toBe('Every Sun and Sat at 09:00 (UTC)');

    expect(describeSchedule('0 0 9 * * 1,3,5', 'UTC')).toBe('Every Mon, Wed, and Fri at 09:00 (UTC)');

    expect(describeSchedule('0 0 9 * * 0,1,2,3,4,5,6', 'UTC')).toBe('Every day at 09:00 (UTC)');

    return;
  });

  return;
});

/**
 * Schedule - Next Run.
 *
 * Checks the next run time shown for a schedule, and that broken or
 * impossible schedules show nothing.
 *
 * @since 1.2.4
 */
describe('nextRun', () => {
  it('shows the next run or nothing when there is none', () => {
    const daily: Tests_Web_Schedule_NextRun_ShowsTheNextRunOrNothingWhenThereIsNone_Daily = nextRun(' 0 0 4 * * * ', 'UTC');

    expect(daily).not.toBeNull();

    expect(daily).toContain(' at 04:00');

    expect(nextRun('not a cron', 'UTC')).toBeNull();

    expect(nextRun('0 0 0 30 2 *', 'UTC')).toBeNull();

    return;
  });

  return;
});
