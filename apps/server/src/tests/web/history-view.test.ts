import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  HistoryView,
  ResultList,
} from '@/web/history-view.tsx';

import type {
  Tests_Web_HistoryView_HistoryView_ShowsLoadingEmptyAndFailedStates_Html,
  Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Html,
  Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Readable,
  Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Reports,
  Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_CompactHtml,
  Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_FullHtml,
  Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_Result,
} from '@/types/tests/web/history-view.test.d.ts';

/**
 * History View - Result List.
 *
 * Keeps compact overview rows short while expanded history retains recovery
 * detail. Long image references and Docker IDs use the shared safe tokens.
 *
 * @since 1.1.0
 */
describe('ResultList', () => {
  it('separates summaries from full detail', () => {
    const result: Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_Result = {
      container: 'e2e-app',
      detail: `New container unhealthy; replacement ${'d'.repeat(64)} was kept. Previous image sha256:${'e'.repeat(64)}; previous container config summary: {"configuredImage":"localhost:22690/e2e/a-very-long-repository-name/with-nested-path-segments/app:latest"}`,
      image: 'localhost:22690/e2e/a-very-long-repository-name/with-nested-path-segments/app:latest',
      status: 'kept-unhealthy',
      summary: 'Replacement failed its startup check; previous container kept as e2e-app-outpost-kept-20261106T040413Z',
    };
    const compactHtml: Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_CompactHtml = renderToStaticMarkup(createElement(ResultList, {
      compact: true,
      results: [result],
    }));
    const fullHtml: Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_FullHtml = renderToStaticMarkup(createElement(ResultList, {
      results: [result],
    }));

    expect(compactHtml).toContain('Replacement failed its startup check');

    expect(compactHtml).not.toContain('previous container config summary');

    expect(compactHtml).toContain('<span>e2e-</span><wbr/><span>app-</span><wbr/><span>outpost-</span><wbr/><span>kept-</span><wbr/>');

    expect(compactHtml).toContain(`${String.fromCodePoint(160)}·${String.fromCodePoint(160)}`);

    expect(fullHtml).toContain('previous container config summary');

    expect(fullHtml).toContain(`data-full-value="${'d'.repeat(64)}" title="${'d'.repeat(64)}">dddddddddddd…</span>`);

    expect(fullHtml).toContain('<span>a-very-long-repository-name/</span><wbr/>');

    expect(fullHtml).not.toContain('<span>a-very-long-</span>');

    expect(renderToStaticMarkup(createElement(ResultList, { results: [] }))).toBe('<p class="select-list select-list-empty">No containers were checked.</p>');

    return;
  });

  return;
});

/**
 * History View - History View.
 *
 * Checks the history page while it loads, when it fails or is empty, and the
 * one-line summary shown for each finished check.
 *
 * @since 1.2.4
 */
describe('HistoryView', () => {
  it('shows loading, empty, and failed states', () => {
    const html: Tests_Web_HistoryView_HistoryView_ShowsLoadingEmptyAndFailedStates_Html = [
      renderToStaticMarkup(createElement(HistoryView, {
        error: null,
        history: null,
        onRefresh: async () => undefined,
      })),
      renderToStaticMarkup(createElement(HistoryView, {
        error: new Error('The server is offline.'),
        history: null,
        onRefresh: async () => undefined,
      })),
      renderToStaticMarkup(createElement(HistoryView, {
        error: 'broken',
        history: [],
        onRefresh: async () => undefined,
      })),
    ].join('\n');

    expect(html).toContain('Loading the history…');

    expect(html).toContain('<div class="detail-loading">The server is offline.</div>');

    expect(html).toContain('No checks have run yet.');

    expect(html).toContain('<span>The history could not be loaded.</span>');

    return;
  });

  it('summarizes each check in the list', () => {
    const reports: Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Reports = [
      {
        action: 'update',
        error: 'Docker socket is unreachable',
        finishedAt: '2026-06-01T04:00:30.000Z',
        results: [],
        rollback: false,
        startedAt: '2026-06-01T04:00:00.000Z',
        trigger: 'schedule',
      },
      {
        action: 'update',
        finishedAt: '2026-05-31T04:02:00.000Z',
        results: [
          {
            container: 'web',
            detail: 'Pulled the new image',
            image: 'nginx:1',
            status: 'updated',
          },
          {
            container: 'db',
            detail: 'Nothing new',
            image: 'postgres:17',
            status: 'up-to-date',
          },
        ],
        startedAt: '2026-05-31T04:00:00.000Z',
        trigger: null,
      },
      {
        action: 'check',
        finishedAt: '2026-05-30T04:00:05.000Z',
        results: [{
          container: 'db',
          detail: 'Nothing new',
          image: 'postgres:17',
          status: 'up-to-date',
        }],
        startedAt: '2026-05-30T04:00:00.000Z',
      },
    ];
    const html: Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Html = renderToStaticMarkup(createElement(HistoryView, {
      error: null,
      history: reports,
      onRefresh: async () => undefined,
    }));
    const readable: Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Readable = html.split(String.fromCodePoint(160)).join(' ');

    expect(html).toContain('aria-label="Failed" class="status-dot status-error"');

    expect(html).toContain('aria-label="Finished" class="status-dot status-seeding"');

    expect(html).toContain('aria-label="Finished" class="status-dot status-paused"');

    expect(html).toContain('<span class="tag">Schedule</span>');

    expect(html).toContain('<span class="tag tag-warning">Rollback disabled</span>');

    expect(html).toContain('<span class="tag">Check</span>');

    expect(readable).toContain('took 30s</small>');

    expect(readable).toContain('took 2m · 1 updated · 1 up to date</small>');

    expect(html).not.toContain('history-results');

    return;
  });

  return;
});
