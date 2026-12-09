import type {
  Web_Format_FormatDate_Value,
  Web_Format_FormatDuration_Seconds,
  Web_Format_FormatRelative_Formatter,
  Web_Format_FormatRelative_Now,
  Web_Format_KeepTogether_Returns,
} from '../../web/format.d.ts';

/**
 * Format - Format Date - Says Never Or Unknown For Missing And Broken Dates.
 *
 * @since 1.2.4
 */
export type Tests_Web_Format_FormatDate_SaysNeverOrUnknownForMissingAndBrokenDates_Written = Web_Format_FormatDate_Value;

/**
 * Format - Format Duration - Uses The Largest Two Units.
 *
 * @since 1.2.4
 */
export type Tests_Web_Format_FormatDuration_UsesTheLargestTwoUnits_Seconds = Web_Format_FormatDuration_Seconds;

/**
 * Format - Format Relative - Counts Back In The Largest Whole Unit.
 *
 * @since 1.2.4
 */
export type Tests_Web_Format_FormatRelative_CountsBackInTheLargestWholeUnit_Now = Web_Format_FormatRelative_Now;

export type Tests_Web_Format_FormatRelative_CountsBackInTheLargestWholeUnit_Formatter = Web_Format_FormatRelative_Formatter;

/**
 * Format - Keep Together - Joins A Phrase With No Break Spaces.
 *
 * @since 1.2.4
 */
export type Tests_Web_Format_KeepTogether_JoinsAPhraseWithNoBreakSpaces_Phrase = Web_Format_KeepTogether_Returns;
