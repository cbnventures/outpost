import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  describe,
  expect,
  it,
} from 'vitest';

import { Runner as History } from '../history.js';

import type {
  Tests_History_Directory,
  Tests_History_History_KeepsTheNewestReportsAcrossRestarts_History,
  Tests_History_History_KeepsTheNewestReportsAcrossRestarts_Reloaded,
  Tests_History_History_KeepsWhatStartedEachCheck_History,
  Tests_History_History_KeepsWhatStartedEachCheck_Reloaded,
} from '../types/tests/history.test.d.ts';

/**
 * Tests - History - Directory.
 *
 * Temporary data directory standing in for the /config volume, removed
 * after the suite.
 *
 * @since 0.0.1
 */
const directory: Tests_History_Directory = mkdtempSync(join(tmpdir(), 'outpost-history-'));

/**
 * Tests - History - History.
 *
 * Checks the newest-first order, the size limit, and that a new
 * instance reads back what an earlier one saved.
 *
 * @since 0.0.1
 */
describe('history', () => {
  afterAll(() => {
    rmSync(directory, {
      recursive: true,
      force: true,
    });

    return;
  });

  it('keeps the newest reports across restarts', () => {
    const history: Tests_History_History_KeepsTheNewestReportsAcrossRestarts_History = new History(join(directory, 'nested', 'history.json'), 2);

    for (const hour of [
      '01',
      '02',
      '03',
    ]) {
      history.add({
        startedAt: `2026-10-24T${hour}:00:00.000Z`,
        finishedAt: `2026-10-24T${hour}:00:05.000Z`,
        results: [],
      });
    }

    const reloaded: Tests_History_History_KeepsTheNewestReportsAcrossRestarts_Reloaded = new History(join(directory, 'nested', 'history.json'), 2);

    expect(reloaded.list().map((report) => report['startedAt'])).toStrictEqual([
      '2026-10-24T03:00:00.000Z',
      '2026-10-24T02:00:00.000Z',
    ]);

    expect(readFileSync(join(directory, 'nested', 'history.json'), 'utf-8')).toContain('03:00:05');

    expect(new History(join(directory, 'missing.json'), 2).list()).toStrictEqual([]);

    return;
  });

  it('keeps what started each check', () => {
    const history: Tests_History_History_KeepsWhatStartedEachCheck_History = new History(join(directory, 'triggers.json'), 10);

    history.add({
      startedAt: '2026-10-24T04:00:00.000Z',
      finishedAt: '2026-10-24T04:00:05.000Z',
      results: [],
    });

    history.add({
      startedAt: '2026-10-24T05:00:00.000Z',
      finishedAt: '2026-10-24T05:00:05.000Z',
      results: [],
      trigger: 'api',
    });

    const reloaded: Tests_History_History_KeepsWhatStartedEachCheck_Reloaded = new History(join(directory, 'triggers.json'), 10);

    expect(reloaded.list().map((report) => report['trigger'])).toStrictEqual([
      'api',
      undefined,
    ]);

    return;
  });

  return;
});
