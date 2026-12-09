import type { Runner as Attempts } from '../../../lib/attempts.js';

/**
 * Tests - Lib - Attempts - Sign In Attempts - Clears The Count After A Successful Sign In.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Attempts_SignInAttempts_ClearsTheCountAfterASuccessfulSignIn_Attempts = Attempts;

/**
 * Tests - Lib - Attempts - Sign In Attempts - Refuses The Eleventh Attempt Within Fifteen Minutes.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Attempts_SignInAttempts_RefusesTheEleventhAttemptWithinFifteenMinutes_Clock_Value = number;

export type Tests_Lib_Attempts_SignInAttempts_RefusesTheEleventhAttemptWithinFifteenMinutes_Clock = {
  value: Tests_Lib_Attempts_SignInAttempts_RefusesTheEleventhAttemptWithinFifteenMinutes_Clock_Value;
};

export type Tests_Lib_Attempts_SignInAttempts_RefusesTheEleventhAttemptWithinFifteenMinutes_Attempts = Attempts;
