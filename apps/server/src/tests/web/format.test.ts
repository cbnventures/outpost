import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  formatDate,
  formatDuration,
  formatRelative,
  formatShortDate,
  keepTogether,
} from '@/web/format.ts';

import type {
  Tests_Web_Format_FormatDate_SaysNeverOrUnknownForMissingAndBrokenDates_Written,
  Tests_Web_Format_FormatDuration_UsesTheLargestTwoUnits_Seconds,
  Tests_Web_Format_FormatRelative_CountsBackInTheLargestWholeUnit_Formatter,
  Tests_Web_Format_FormatRelative_CountsBackInTheLargestWholeUnit_Now,
  Tests_Web_Format_KeepTogether_JoinsAPhraseWithNoBreakSpaces_Phrase,
} from '@/types/tests/web/format.test.d.ts';

/**
 * Format - Date.
 *
 * Checks the long and short date text, including the words shown for dates
 * that are missing or cannot be read.
 *
 * @since 1.2.4
 */
describe('formatDate', () => {
  it('says never or unknown for missing and broken dates', () => {
    const written: Tests_Web_Format_FormatDate_SaysNeverOrUnknownForMissingAndBrokenDates_Written = '2026-03-04T05:06:00.000Z';

    expect(formatDate(written)).toBe(new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(written)));

    expect(formatShortDate(written)).toBe(new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
    }).format(new Date(written)));

    for (const missing of [
      null,
      undefined,
      '',
    ]) {
      expect(formatDate(missing)).toBe('Never');

      expect(formatShortDate(missing)).toBe('never');
    }

    expect(formatDate('yesterday-ish')).toBe('Unknown');

    expect(formatShortDate('yesterday-ish')).toBe('unknown');

    return;
  });

  return;
});

/**
 * Format - Duration.
 *
 * Checks how long-running work is described, from seconds up to days,
 * and the dash shown for times that cannot be measured.
 *
 * @since 1.2.4
 */
describe('formatDuration', () => {
  it('uses the largest two units', () => {
    const seconds: Tests_Web_Format_FormatDuration_UsesTheLargestTwoUnits_Seconds = 42.4;

    expect(formatDuration(seconds)).toBe('42s');

    expect(formatDuration(310)).toBe('5m');

    expect(formatDuration(11_220)).toBe('3h 7m');

    expect(formatDuration(190_800)).toBe('2d 5h');

    expect(formatDuration(-1)).toBe('—');

    expect(formatDuration(Number.NaN)).toBe('—');

    return;
  });

  return;
});

/**
 * Format - Relative.
 *
 * Checks how long ago something happened, from just now up to a full date,
 * and the words shown for missing or unreadable times.
 *
 * @since 1.2.4
 */
describe('formatRelative', () => {
  it('counts back in the largest whole unit', () => {
    const now: Tests_Web_Format_FormatRelative_CountsBackInTheLargestWholeUnit_Now = Date.parse('2026-06-01T12:00:00.000Z');
    const formatter: Tests_Web_Format_FormatRelative_CountsBackInTheLargestWholeUnit_Formatter = new Intl.RelativeTimeFormat(undefined, {
      numeric: 'auto',
    });

    expect(formatRelative('2026-06-01T11:59:30.000Z', now)).toBe('just now');

    expect(formatRelative('2026-06-01T11:50:00.000Z', now)).toBe(formatter.format(-10, 'minute'));

    expect(formatRelative('2026-06-01T07:00:00.000Z', now)).toBe(formatter.format(-5, 'hour'));

    expect(formatRelative('2026-05-29T12:00:00.000Z', now)).toBe(formatter.format(-3, 'day'));

    expect(formatRelative('2026-01-01T12:00:00.000Z', now)).toBe(formatDate('2026-01-01T12:00:00.000Z'));

    expect(formatRelative(null, now)).toBe('never');

    expect(formatRelative('later', now)).toBe('unknown');

    expect(formatRelative(new Date().toISOString())).toBe('just now');

    return;
  });

  return;
});

/**
 * Format - Keep Together.
 *
 * Checks that a phrase cannot be split across two lines, because every
 * space in it becomes a no-break space.
 *
 * @since 1.2.4
 */
describe('keepTogether', () => {
  it('joins a phrase with no-break spaces', () => {
    const phrase: Tests_Web_Format_KeepTogether_JoinsAPhraseWithNoBreakSpaces_Phrase = keepTogether('in 5 minutes');

    expect(phrase.includes(' ')).toBe(false);

    expect(phrase.split(String.fromCodePoint(160))).toStrictEqual([
      'in',
      '5',
      'minutes',
    ]);

    return;
  });

  return;
});
