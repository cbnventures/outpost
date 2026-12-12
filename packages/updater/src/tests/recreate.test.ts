import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { recreateContainer } from '../recreate.js';

import type {
  Tests_Recreate_CreateDependencies_Returns,
  Tests_Recreate_InspectContainer,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Container,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_CurrentTime,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Dependencies,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Events,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Outcome,
  Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Replacement,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Dependencies,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Leftover,
  Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Outcome,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Container,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Dependencies,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_FirstOutcome,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Replacement,
  Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_SecondOutcome,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Container,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Dependencies,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Events,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Outcome,
  Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Replacement,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Container,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Dependencies,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Events,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Outcome,
  Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Replacement,
} from '../types/tests/recreate.test.d.ts';

/**
 * Recreate - Create Dependencies.
 *
 * Builds a fully mocked Engine boundary for exercising the container swap.
 * Each test supplies the ordered inspect answers for its Docker scenario.
 *
 * @returns {Tests_Recreate_CreateDependencies_Returns}
 *
 * @since 1.1.0
 */
function createDependencies(): Tests_Recreate_CreateDependencies_Returns {
  return {
    engine: {
      connectNetwork: vi.fn(async () => undefined),
      createContainer: vi.fn(async () => 'new-id'),
      inspectContainer: vi.fn<Tests_Recreate_InspectContainer>(),
      inspectImage: vi.fn(async () => undefined),
      listContainers: vi.fn(async () => []),
      pullImage: vi.fn(async () => undefined),
      removeContainer: vi.fn(async () => undefined),
      removeImage: vi.fn(async () => true),
      renameContainer: vi.fn(async () => undefined),
      startContainer: vi.fn(async () => undefined),
      stopContainer: vi.fn(async () => undefined),
    },
    now: () => new Date('2026-10-24T00:00:00.000Z'),
    sleep: vi.fn(async () => undefined),
  };
}

/**
 * Recreate - Container.
 *
 * Verifies kept originals vacate the reserved rollback name and that a crash
 * leftover stops an update before Outpost mutates any container.
 *
 * @since 1.1.0
 */
describe('recreateContainer', () => {
  it('frees the reserved name for the next update', async () => {
    const container: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: { Image: 'nginx:2' },
      State: {
        Health: { Status: 'unhealthy' },
        Running: true,
        Status: 'running',
      },
    };
    const dependencies: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_Dependencies = createDependencies();

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce(replacement)
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        Id: 'newer-id',
        Image: 'sha256:newer',
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce({
        ...replacement,
        Id: 'newer-id',
        Image: 'sha256:newer',
        State: {
          Health: { Status: 'healthy' },
          Running: true,
          Status: 'running',
        },
      });

    dependencies['engine']['createContainer']
      .mockResolvedValueOnce('new-id')
      .mockResolvedValueOnce('newer-id');

    const firstOutcome: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_FirstOutcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies, false);

    expect(firstOutcome).toMatchObject({
      status: 'kept-unhealthy',
      detail: expect.stringContaining('web-outpost-kept-20261024T000000Z'),
    });

    expect(firstOutcome['detail']).toContain('old-id');

    expect(firstOutcome['detail']).toContain('sha256:old');

    expect(dependencies['engine']['renameContainer']).toHaveBeenNthCalledWith(1, 'old-id', 'web-outpost-previous');

    expect(dependencies['engine']['renameContainer']).toHaveBeenNthCalledWith(2, 'old-id', 'web-outpost-kept-20261024T000000Z');

    const secondOutcome: Tests_Recreate_RecreateContainer_FreesTheReservedNameForTheNextUpdate_SecondOutcome = await recreateContainer(replacement, undefined, 'nginx:3', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(secondOutcome['status']).toBe('updated');

    expect(dependencies['engine']['renameContainer']).toHaveBeenNthCalledWith(3, 'new-id', 'web-outpost-previous');

    expect(dependencies['engine']['removeContainer']).toHaveBeenCalledExactlyOnceWith('new-id');

    return;
  });

  it('fails before stopping when the reserved name exists', async () => {
    const dependencies: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Dependencies = createDependencies();
    const leftover: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Leftover = {
      Id: 'leftover-id',
      Name: '/web-outpost-previous',
      Image: 'sha256:leftover',
      Config: { Image: 'nginx:old' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: false,
        Status: 'exited',
      },
    };

    dependencies['engine']['inspectContainer'].mockResolvedValueOnce(leftover);

    const outcome: Tests_Recreate_RecreateContainer_FailsBeforeStoppingWhenTheReservedNameExists_Outcome = await recreateContainer({
      ...leftover,
      Id: 'current-id',
      Name: '/web',
      Image: 'sha256:current',
      Config: { Image: 'nginx:1' },
      State: {
        Running: true,
        Status: 'running',
      },
    }, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome).toMatchObject({
      status: 'failed',
      detail: expect.stringContaining('leftover container web-outpost-previous (leftover-id)'),
    });

    expect(outcome['detail']).toContain('Remove or rename web-outpost-previous');

    expect(dependencies['engine']['stopContainer']).not.toHaveBeenCalled();

    expect(dependencies['engine']['renameContainer']).not.toHaveBeenCalled();

    expect(dependencies['engine']['removeContainer']).not.toHaveBeenCalled();

    expect(dependencies['engine']['createContainer']).not.toHaveBeenCalled();

    return;
  });

  it('logs the last healthcheck entry before removing an unhealthy replacement', async () => {
    const events: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Events = [];
    const dependencies: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        events.push(`log:${message}`);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: { Image: 'nginx:2' },
      State: {
        Health: {
          Status: 'unhealthy',
          FailingStreak: 3,
          Log: [
            {
              ExitCode: 0,
              Output: 'healthy earlier',
            },
            {
              ExitCode: 1,
              Output: [
                '  curl: (7) Failed to connect',
                'line two  ',
              ].join('\n'),
            },
          ],
        },
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
      events.push(`remove:${id}`);

      return;
    });

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce(replacement);

    const outcome: Tests_Recreate_RecreateContainer_LogsTheLastHealthcheckEntryBeforeRemovingAnUnhealthyReplacement_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('rolled-back');

    expect(outcome['detail']).toContain('last health check exit code 1');

    expect(outcome['detail']).not.toContain('curl: (7)');

    expect(outcome['detail']).not.toContain('line two');

    expect(events).toHaveLength(2);

    expect(events[0]).toContain('log:');

    expect(events[0]).toContain('web');

    expect(events[0]).toContain('new-id');

    expect(events[0]).toContain('last health check exit code 1: curl: (7) Failed to connect line two');

    expect(events[1]).toBe('remove:new-id');

    return;
  });

  it('caps long healthcheck output and logs it on health timeout before rollback', async () => {
    const events: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Events = [];
    let currentTime: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_CurrentTime = Date.parse('2026-10-24T00:00:00.000Z');
    const dependencies: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Dependencies = {
      ...createDependencies(),
      now: () => new Date(currentTime),
      sleep: vi.fn(async (milliseconds) => {
        currentTime += milliseconds;

        return;
      }),
      logWarn: (message) => {
        events.push(`log:${message}`);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: {
        Healthcheck: {
          Interval: 5_000_000_000,
          StartPeriod: 5_000_000_000,
        },
        Image: 'nginx:2',
      },
      State: {
        Health: {
          Status: 'starting',
          FailingStreak: 2,
          Log: [{
            ExitCode: 28,
            Output: 'x'.repeat(400),
          }],
        },
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
      events.push(`remove:${id}`);

      return;
    });

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValue(replacement);

    const outcome: Tests_Recreate_RecreateContainer_CapsLongHealthcheckOutputAndLogsItOnHealthTimeoutBeforeRollback_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('rolled-back');

    expect(outcome['detail']).toContain('New container did not become healthy within 30s');

    expect(outcome['detail']).toContain('last health check exit code 28');

    expect(outcome['detail']).not.toContain('x'.repeat(20));

    expect(events).toHaveLength(2);

    expect(events[0]).toContain('last health check exit code 28:');

    expect(events[0]).toContain('...');

    expect(events[0]).not.toContain('x'.repeat(250));

    expect(events[1]).toBe('remove:new-id');

    return;
  });

  it('strips ANSI escape sequences and control characters from healthcheck logs without leaking output into detail', async () => {
    const events: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Events = [];
    const dependencies: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Dependencies = {
      ...createDependencies(),
      logWarn: (message) => {
        events.push(`log:${message}`);

        return;
      },
    };
    const container: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Container = {
      Id: 'old-id',
      Name: '/web',
      Image: 'sha256:old',
      Config: { Image: 'nginx:1' },
      HostConfig: { NetworkMode: 'bridge' },
      NetworkSettings: { Networks: { bridge: {} } },
      Mounts: [],
      State: {
        Running: true,
        Status: 'running',
      },
    };
    const replacement: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Replacement = {
      ...container,
      Id: 'new-id',
      Image: 'sha256:new',
      Config: { Image: 'nginx:2' },
      State: {
        Health: {
          Status: 'unhealthy',
          FailingStreak: 3,
          Log: [{
            ExitCode: 2,
            Output: '\u001b[31mERR\u001b[0m\u001b]0;title\u0007\u001b]8;;https://example.com\u001b\\Bearer\u001b]8;;\u001b\\\u0000secret-token\u007f\u0085line2\u2028line3\u2029\tend',
          }],
        },
        Running: true,
        Status: 'running',
      },
    };

    dependencies['engine']['removeContainer'].mockImplementation(async (id) => {
      events.push(`remove:${id}`);

      return;
    });

    dependencies['engine']['inspectContainer']
      .mockRejectedValueOnce(new Error('Docker Engine API returned HTTP 404: No such container: web-outpost-previous'))
      .mockResolvedValueOnce({
        ...replacement,
        State: {
          Running: false,
          Status: 'created',
        },
      })
      .mockResolvedValueOnce(replacement);

    const outcome: Tests_Recreate_RecreateContainer_StripsAnsiEscapeSequencesAndControlCharactersFromHealthcheckLogsWithoutLeakingOutputIntoDetail_Outcome = await recreateContainer(container, undefined, 'nginx:2', {
      healthTimeoutSeconds: 30,
      settleSeconds: 2,
      stopTimeoutSeconds: 10,
    }, dependencies);

    expect(outcome['status']).toBe('rolled-back');

    expect(outcome['detail']).toContain('last health check exit code 2');

    expect(outcome['detail']).not.toContain('secret-token');

    expect(outcome['detail']).not.toContain('Bearer');

    expect(events).toHaveLength(2);

    expect(events[0]).toContain('last health check exit code 2: ERRBearer secret-token line2 line3 end');

    expect(events[0]).not.toContain('\u001b');

    expect(events[0]).not.toContain('\u0000');

    expect(events[0]).not.toContain('\u007f');

    expect(events[0]).not.toContain('\u0085');

    expect(events[0]).not.toContain('\u2028');

    expect(events[0]).not.toContain('\u2029');

    expect(events[1]).toBe('remove:new-id');

    return;
  });

  return;
});
