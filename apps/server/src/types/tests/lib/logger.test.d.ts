import type { MockInstance } from 'vitest';

/**
 * Tests - Lib - Logger - Test - Stderr.
 *
 * @since 1.2.0
 */
export type Tests_Lib_LoggerTest_Stderr = MockInstance<typeof process.stderr.write>;

/**
 * Tests - Lib - Logger - Test - Stdout.
 *
 * @since 1.2.0
 */
export type Tests_Lib_LoggerTest_Stdout = MockInstance<typeof process.stdout.write>;
