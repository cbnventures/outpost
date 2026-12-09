import {
  describe,
  expect,
  it,
} from 'vitest';

import { formatDate } from '@/web/format.ts';
import {
  formatUntil,
  shortDigests,
} from '@/web/outpost-format.ts';

import type {
  Tests_Web_OutpostFormat_FormatUntil_CountsForwardInTheLargestWholeUnit_Formatter,
  Tests_Web_OutpostFormat_FormatUntil_CountsForwardInTheLargestWholeUnit_Now,
  Tests_Web_OutpostFormat_ShortDigests_ShortensLongDigestsInsideText_Digest,
} from '@/types/tests/web/outpost-format.test.d.ts';

/**
 * Outpost Format - Format Until.
 *
 * Checks how long until the next run, from under a minute up to a full date,
 * and the words shown when nothing is scheduled.
 *
 * @since 1.2.4
 */
describe('formatUntil', () => {
  it('counts forward in the largest whole unit', () => {
    const now: Tests_Web_OutpostFormat_FormatUntil_CountsForwardInTheLargestWholeUnit_Now = Date.parse('2026-06-01T12:00:00.000Z');
    const formatter: Tests_Web_OutpostFormat_FormatUntil_CountsForwardInTheLargestWholeUnit_Formatter = new Intl.RelativeTimeFormat(undefined, {
      numeric: 'auto',
    });

    expect(formatUntil('2026-06-01T12:00:30.000Z', now)).toBe('in under a minute');

    expect(formatUntil('2026-06-01T12:10:00.000Z', now)).toBe(formatter.format(10, 'minute'));

    expect(formatUntil('2026-06-01T17:00:00.000Z', now)).toBe(formatter.format(5, 'hour'));

    expect(formatUntil('2026-06-04T12:00:00.000Z', now)).toBe(formatter.format(3, 'day'));

    expect(formatUntil('2026-12-01T12:00:00.000Z', now)).toBe(formatDate('2026-12-01T12:00:00.000Z'));

    expect(formatUntil(undefined, now)).toBe('not scheduled');

    expect(formatUntil('soon', now)).toBe('unknown');

    expect(formatUntil(new Date().toISOString())).toBe('in under a minute');

    return;
  });

  return;
});

/**
 * Outpost Format - Short Digests.
 *
 * Checks that long image digests are cut to twelve characters wherever they
 * appear in a message.
 *
 * @since 1.2.4
 */
describe('shortDigests', () => {
  it('shortens long digests inside text', () => {
    const digest: Tests_Web_OutpostFormat_ShortDigests_ShortensLongDigestsInsideText_Digest = 'a'.repeat(12) + 'b'.repeat(52);

    expect(shortDigests(`Pulled sha256:${digest} for web`)).toBe(`Pulled sha256:${'a'.repeat(12)}… for web`);

    expect(shortDigests(`Image ${digest} is running`)).toBe(`Image ${'a'.repeat(12)}… is running`);

    expect(shortDigests('No digest here')).toBe('No digest here');

    return;
  });

  return;
});
