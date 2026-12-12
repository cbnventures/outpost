import type { Mock } from 'vitest';

import type {
  Recreate_RecreateContainer_Container,
  Recreate_RecreateContainer_Dependencies,
  Recreate_RecreateContainer_Outcome,
} from '../recreate.d.ts';
import type { Shared_Engine } from '../shared.d.ts';

/**
 * Recreate - Create dependencies.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_InspectContainer = Shared_Engine['inspectContainer'];

export type Tests_Recreate_FakeEngine = { [Key in keyof Shared_Engine]: Mock<Shared_Engine[Key]> };

export type Tests_Recreate_CreateDependencies_Returns = Omit<Recreate_RecreateContainer_Dependencies, 'engine'> & {
  engine: Tests_Recreate_FakeEngine;
};

/**
 * Recreate - Recreate container - Caps long healthcheck output and logs it on health timeout before rollback.
 *
 * @since 1.2.6
 */
export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Events = string[];

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_CurrentTime = number;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Fails before stopping when the reserved name exists.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Leftover = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Frees the reserved name for the next update.
 *
 * @since 1.1.0
 */
export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_FirstOutcome = Recreate_RecreateContainer_Outcome;

export type Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_SecondOutcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Logs the last healthcheck entry before removing an unhealthy replacement.
 *
 * @since 1.2.6
 */
export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Events = string[];

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Outcome = Recreate_RecreateContainer_Outcome;

/**
 * Recreate - Recreate container - Strips ANSI escape sequences and control characters from healthcheck logs without leaking output into detail.
 *
 * @since 1.2.6
 */
export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Events = string[];

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Dependencies = Tests_Recreate_CreateDependencies_Returns;

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Container = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Replacement = Recreate_RecreateContainer_Container;

export type Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Outcome = Recreate_RecreateContainer_Outcome;
