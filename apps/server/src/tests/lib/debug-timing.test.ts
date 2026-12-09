import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { timedEngine, timedFetch } from '../../lib/debug-timing.js';
import { logDebug, setDebugLogging } from '../../lib/logger.js';

import type {
  Tests_Lib_DebugTiming_Answer,
  Tests_Lib_DebugTiming_FakeEngine_InspectContainer_Returns,
  Tests_Lib_DebugTiming_FakeEngine_ListContainers_Returns,
  Tests_Lib_DebugTiming_FakeEngine_Name,
  Tests_Lib_DebugTiming_Fetch,
  Tests_Lib_DebugTiming_Lines,
  Tests_Lib_DebugTiming_Write,
} from '../../types/tests/lib/debug-timing.test.d.ts';

/**
 * Tests - Lib - Debug Timing.
 *
 * Stands in for the Docker engine, with a private field like the real one, so the
 * timing wrapper is shown to run each call on the engine itself.
 *
 * @since 1.1.0
 */
class FakeEngine {
  /**
   * Tests - Lib - Debug Timing - Name.
   *
   * A private field the wrapped calls must still reach.
   * It names the one fixture container.
   *
   * @private
   *
   * @since 1.1.0
   */
  readonly #name: Tests_Lib_DebugTiming_FakeEngine_Name = 'fixture-container';

  /**
   * Tests - Lib - Debug Timing - Version.
   *
   * A plain value the wrapper passes through untouched.
   * Only methods are timed.
   *
   * @since 1.1.0
   */
  public readonly version: Tests_Lib_DebugTiming_FakeEngine_Name = '1.47';

  /**
   * Tests - Lib - Debug Timing - Inspect Container.
   *
   * Fails like Docker does for a container that's gone.
   * The error names the container.
   *
   * @returns {Tests_Lib_DebugTiming_FakeEngine_InspectContainer_Returns}
   *
   * @since 1.1.0
   */
  public async inspectContainer(): Tests_Lib_DebugTiming_FakeEngine_InspectContainer_Returns {
    return Promise.reject(new Error(`No such container: ${this.#name}`));
  }

  /**
   * Tests - Lib - Debug Timing - List Containers.
   *
   * Answers with the one fixture container.
   * It reads the private field, as the real engine reads its own.
   *
   * @returns {Tests_Lib_DebugTiming_FakeEngine_ListContainers_Returns}
   *
   * @since 1.1.0
   */
  public async listContainers(): Tests_Lib_DebugTiming_FakeEngine_ListContainers_Returns {
    return [this.#name];
  }
}

describe('debug timing', () => {
  afterEach(() => {
    setDebugLogging(false);

    vi.restoreAllMocks();

    return;
  });

  it('writes DEBUG lines only while debug logging is on', () => {
    const write: Tests_Lib_DebugTiming_Write = vi.spyOn(process.stdout, 'write').mockReturnValue(true);

    logDebug('test', 'hidden while off');

    setDebugLogging(true);

    logDebug('test', 'shown while on');

    const lines: Tests_Lib_DebugTiming_Lines = write.mock.calls.map((call) => String(call[0]));

    expect(lines).toEqual([expect.stringContaining(' DEBUG test: shown while on\n')]);

    return;
  });

  it('logs registry requests by origin and path, without the query string', async () => {
    const write: Tests_Lib_DebugTiming_Write = vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    const answer: Tests_Lib_DebugTiming_Answer = new Response(null, { status: 200 });
    const fetchFunction: Tests_Lib_DebugTiming_Fetch = vi.fn<typeof fetch>(async () => answer);

    await timedFetch(fetchFunction)('https://registry.example.test/token?scope=repository:library/nginx:pull');

    setDebugLogging(true);

    vi.spyOn(Date, 'now')
      .mockReturnValueOnce(1_000)
      .mockReturnValueOnce(1_120);

    expect(await timedFetch(fetchFunction)('https://registry.example.test/v2/library/nginx/manifests/latest?tag=1', {
      method: 'HEAD',
    })).toBe(answer);

    const lines: Tests_Lib_DebugTiming_Lines = write.mock.calls.map((call) => String(call[0]));

    expect(lines).toEqual([expect.stringContaining(' DEBUG registry: Registry request HEAD https://registry.example.test/v2/library/nginx/manifests/latest answered 200 after 120 ms\n')]);

    return;
  });

  it('logs a failed registry request and passes the error on', async () => {
    const write: Tests_Lib_DebugTiming_Write = vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    const fetchFunction: Tests_Lib_DebugTiming_Fetch = vi.fn<typeof fetch>(async () => Promise.reject(new Error('connect ECONNREFUSED')));

    setDebugLogging(true);

    vi.spyOn(Date, 'now')
      .mockReturnValueOnce(2_000)
      .mockReturnValueOnce(2_050);

    await expect(timedFetch(fetchFunction)('https://registry.example.test/v2/')).rejects.toThrow('connect ECONNREFUSED');

    const lines: Tests_Lib_DebugTiming_Lines = write.mock.calls.map((call) => String(call[0]));

    expect(lines).toEqual([expect.stringContaining(' DEBUG registry: Registry request GET https://registry.example.test/v2/ failed after 50 ms: connect ECONNREFUSED\n')]);

    return;
  });

  it('logs slow and failed Docker calls and passes every answer through', async () => {
    const write: Tests_Lib_DebugTiming_Write = vi.spyOn(process.stdout, 'write').mockReturnValue(true);
    const engine: FakeEngine = timedEngine(new FakeEngine());

    setDebugLogging(true);

    vi.spyOn(Date, 'now')
      .mockReturnValueOnce(1_000)
      .mockReturnValueOnce(2_500)
      .mockReturnValueOnce(3_000)
      .mockReturnValueOnce(3_010)
      .mockReturnValueOnce(4_000)
      .mockReturnValueOnce(4_020);

    expect(await engine.listContainers()).toEqual(['fixture-container']);

    expect(await engine.listContainers()).toEqual(['fixture-container']);

    await expect(engine.inspectContainer()).rejects.toThrow('No such container: fixture-container');

    expect(engine.version).toBe('1.47');

    const lines: Tests_Lib_DebugTiming_Lines = write.mock.calls.map((call) => String(call[0]));

    expect(lines).toEqual([
      expect.stringContaining(' DEBUG docker: Slow Docker call: listContainers took 1500 ms\n'),
      expect.stringContaining(' DEBUG docker: Docker call inspectContainer failed after 20 ms: No such container: fixture-container\n'),
    ]);

    return;
  });

  return;
});
