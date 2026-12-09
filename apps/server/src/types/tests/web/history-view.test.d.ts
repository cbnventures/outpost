import type {
  Web_Api_Report,
  Web_Api_Result,
} from '../../web/api.d.ts';

/**
 * History View.
 *
 * @since 1.2.4
 */
export type Tests_Web_HistoryView_HistoryView_ShowsLoadingEmptyAndFailedStates_Html = string;

export type Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Reports = Web_Api_Report[];

export type Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Html = string;

export type Tests_Web_HistoryView_HistoryView_SummarizesEachCheckInTheList_Readable = string;

/**
 * History View.
 *
 * @since 1.1.0
 */
export type Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_Result = Web_Api_Result;

export type Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_CompactHtml = string;

export type Tests_Web_HistoryView_ResultList_SeparatesSummariesFromFullDetail_FullHtml = string;
