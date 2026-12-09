import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  checkDuration,
  countLabel,
  countResults,
  cycleActionCompletedLabel,
  cycleActionLabel,
  cycleActionRunningLabel,
  describeScheduler,
  failedCount,
  modeSummary,
  reportFailed,
  triggerLabel,
} from '@/web/labels.ts';

import type {
  Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_CheckOverview,
  Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_CheckStatus,
  Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_UpdateOverview,
  Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_UpdateStatus,
  Tests_Web_Labels_DescribeScheduler_ReportsLoadingDockerTroubleAndTheNextRun_Overview,
  Tests_Web_Labels_DescribeScheduler_ReportsLoadingDockerTroubleAndTheNextRun_Status,
  Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Overview,
  Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Status,
  Tests_Web_Labels_ResultCounts_TalliesResultsAndSpotsFailures_Report,
  Tests_Web_Labels_ResultCounts_TalliesResultsAndSpotsFailures_Results,
} from '@/types/tests/web/labels.test.d.ts';

/**
 * Labels - Cycle Action Labels.
 *
 * Keeps the running and completed wording aligned with the scheduler action.
 * Both dashboard status surfaces and container result times reuse these labels.
 *
 * @since 1.1.0
 */
describe('cycle action labels', () => {
  it('names checks and updates in their current tense', () => {
    expect(cycleActionRunningLabel('check')).toBe('Checking');

    expect(cycleActionRunningLabel('update')).toBe('Updating');

    expect(cycleActionCompletedLabel('check')).toBe('Checked');

    expect(cycleActionCompletedLabel('update')).toBe('Updated');

    return;
  });

  return;
});

/**
 * Labels - Describe Scheduler.
 *
 * Verifies the sidebar status names the action carried by live scheduler state.
 * The detail follows the same action when a start time is unavailable.
 *
 * @since 1.1.0
 */
describe('describeScheduler', () => {
  it('distinguishes checks from updates', () => {
    const checkOverview: Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_CheckOverview = {
      action: 'check',
      labelMode: 'opt-out',
      monitorOnly: false,
      running: true,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 0,
        failed: 0,
        updated: 0,
      },
    };
    const updateOverview: Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_UpdateOverview = {
      ...checkOverview,
      action: 'update',
    };
    const checkStatus: Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_CheckStatus = describeScheduler(checkOverview, false);
    const updateStatus: Tests_Web_Labels_DescribeScheduler_DistinguishesChecksFromUpdates_UpdateStatus = describeScheduler(updateOverview, false);

    expect(checkStatus).toEqual({
      detail: 'Checking containers',
      label: 'Checking',
      tone: 'connecting',
    });

    expect(updateStatus).toEqual({
      detail: 'Updating containers',
      label: 'Updating',
      tone: 'connecting',
    });

    return;
  });

  it('uses the completed and scheduled actions while idle', () => {
    const overview: Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Overview = {
      labelMode: 'opt-out',
      lastReport: {
        action: 'update',
        finishedAt: '2026-10-25T04:00:05.000Z',
        results: [{
          container: 'web',
          detail: 'Replacement stopped',
          image: 'nginx:1',
          status: 'failed',
        }],
        startedAt: '2026-10-25T04:00:00.000Z',
      },
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 1,
        failed: 1,
        updated: 0,
      },
    };
    const failedStatus: Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Status = describeScheduler(overview, false);
    const errorStatus: Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Status = describeScheduler({
      ...overview,
      lastError: 'Docker socket is unreachable',
    }, false);
    const monitorStatus: Tests_Web_Labels_DescribeScheduler_UsesTheCompletedAndScheduledActions_Status = describeScheduler({
      ...overview,
      lastReport: undefined,
      monitorOnly: true,
    }, false);

    expect(failedStatus['detail']).toBe('1 failed in the last update');

    expect(errorStatus['label']).toBe('Last update failed');

    expect(monitorStatus['detail']).toBe('No check scheduled');

    expect(describeScheduler({
      ...overview,
      lastReport: undefined,
    }, false)['detail']).toBe('No update scheduled');

    return;
  });

  it('reports loading, docker trouble, and the next run', () => {
    const overview: Tests_Web_Labels_DescribeScheduler_ReportsLoadingDockerTroubleAndTheNextRun_Overview = {
      labelMode: 'opt-in',
      monitorOnly: false,
      nextRun: new Date(Date.now() + 10_000).toISOString(),
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 0,
        failed: 0,
        updated: 0,
      },
    };
    const nextStatus: Tests_Web_Labels_DescribeScheduler_ReportsLoadingDockerTroubleAndTheNextRun_Status = describeScheduler(overview, false);

    expect(nextStatus).toEqual({
      detail: 'Next update in under a minute',
      label: 'Idle',
      tone: 'protected',
    });

    expect(describeScheduler(null, false)).toEqual({
      detail: 'Loading…',
      label: 'Outpost',
      tone: 'idle',
    });

    expect(describeScheduler(overview, true)).toEqual({
      detail: 'Check the Docker socket',
      label: 'Can\'t reach Docker',
      tone: 'blocked',
    });

    expect(describeScheduler({
      ...overview,
      running: true,
      startedAt: new Date().toISOString(),
    }, false)).toEqual({
      detail: 'Started just now',
      label: 'Updating',
      tone: 'connecting',
    });

    expect(describeScheduler({
      ...overview,
      lastError: 'Docker socket is unreachable',
    }, false)['label']).toBe('Last update failed');

    return;
  });

  return;
});

/**
 * Labels - Result Counts.
 *
 * Checks the tallies, failure checks, durations, trigger names, and mode
 * sentence shown for a finished check.
 *
 * @since 1.2.4
 */
describe('result counts', () => {
  it('tallies results and spots failures', () => {
    const results: Tests_Web_Labels_ResultCounts_TalliesResultsAndSpotsFailures_Results = [
      {
        container: 'web',
        detail: 'Pulled the new image',
        image: 'nginx:1',
        status: 'updated',
      },
      {
        container: 'api',
        detail: 'New image waiting',
        image: 'node:24',
        status: 'available',
      },
      {
        container: 'worker',
        detail: 'New image waiting',
        image: 'node:24',
        status: 'available',
      },
      {
        container: 'cache',
        detail: 'Health check failed',
        image: 'redis:7',
        status: 'rolled-back',
      },
      {
        container: 'db',
        detail: 'Nothing new',
        image: 'postgres:17',
        status: 'up-to-date',
      },
    ];
    const report: Tests_Web_Labels_ResultCounts_TalliesResultsAndSpotsFailures_Report = {
      error: null,
      finishedAt: '2026-06-01T04:00:42.000Z',
      results,
      startedAt: '2026-06-01T04:00:00.000Z',
      trigger: 'schedule',
    };

    expect(countResults(results)).toStrictEqual([
      {
        count: 1,
        status: 'updated',
      },
      {
        count: 2,
        status: 'available',
      },
      {
        count: 1,
        status: 'rolled-back',
      },
      {
        count: 1,
        status: 'up-to-date',
      },
    ]);

    expect(countLabel({
      count: 1,
      status: 'available',
    })).toBe('1 update available');

    expect(countLabel({
      count: 2,
      status: 'available',
    })).toBe('2 updates available');

    expect(countLabel({
      count: 3,
      status: 'up-to-date',
    })).toBe('3 up to date');

    expect(failedCount(results)).toBe(1);

    expect(reportFailed(report)).toBe(true);

    expect(reportFailed({
      ...report,
      results: [],
    })).toBe(false);

    expect(reportFailed({
      ...report,
      error: 'Docker socket is unreachable',
      results: [],
    })).toBe(true);

    expect(checkDuration(report)).toBe(42);

    expect(triggerLabel('schedule')).toBe('Schedule');

    expect(triggerLabel('webhook')).toBe('webhook');

    expect(triggerLabel(null)).toBe('');

    expect(triggerLabel('')).toBe('');

    expect(cycleActionLabel('check')).toBe('Check');

    expect(cycleActionLabel(undefined)).toBe('Update');

    expect(modeSummary({
      labelMode: 'opt-in',
      monitorOnly: true,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 0,
        failed: 0,
        updated: 0,
      },
    })).toBe('Opt-in: only labeled containers are updated, monitor-only (updates are reported, not applied).');

    expect(modeSummary({
      labelMode: 'opt-out',
      monitorOnly: false,
      running: false,
      schedule: '0 0 4 * * *',
      timeZone: 'UTC',
      totals: {
        cycles: 0,
        failed: 0,
        updated: 0,
      },
    })).toBe('Opt-out: every container is updated unless labeled off.');

    return;
  });

  return;
});
