import type { Mock, MockInstance } from 'vitest';

/**
 * Tests - Lib - Debug Timing - Fake Engine.
 *
 * @since 1.1.0
 */
export type Tests_Lib_DebugTiming_FakeEngine_Name = string;

export type Tests_Lib_DebugTiming_FakeEngine_ListContainers_Returns = Promise<string[]>;

export type Tests_Lib_DebugTiming_FakeEngine_InspectContainer_Returns = Promise<string[]>;

/**
 * Tests - Lib - Debug Timing - Lines.
 *
 * @since 1.1.0
 */
export type Tests_Lib_DebugTiming_Lines = string[];

/**
 * Tests - Lib - Debug Timing - Write.
 *
 * @since 1.1.0
 */
export type Tests_Lib_DebugTiming_Write = MockInstance<typeof process.stdout.write>;

/**
 * Tests - Lib - Debug Timing - Fetch.
 *
 * @since 1.1.0
 */
export type Tests_Lib_DebugTiming_Fetch = Mock<typeof fetch>;

export type Tests_Lib_DebugTiming_Answer = Response;
