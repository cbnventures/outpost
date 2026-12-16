import {
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import {
  ApiError,
  connectEvents,
  downloadBackupExport,
  getCurrentPrincipal,
  getSettings,
  getSetupStatus,
  issueFor,
  login,
  logout,
  startCheck,
  startUpdate,
  submitSecondFactor,
  summaryFor,
} from '@/web/api.ts';

import type {
  Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Close,
  Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_EventSource,
  Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Handlers,
  Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Source,
  Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_Link,
  Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_RevokeObjectUrl,
  Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_Sections,
  Tests_Web_Api_Errors_TurnsErrorEnvelopesIntoFieldMessages_Caught,
  Tests_Web_Api_Errors_TurnsErrorEnvelopesIntoFieldMessages_Plain,
  Tests_Web_Api_FireEvent_Call,
  Tests_Web_Api_FireEvent_Data,
  Tests_Web_Api_FireEvent_Name,
  Tests_Web_Api_FireEvent_Returns,
  Tests_Web_Api_FireEvent_Source,
  Tests_Web_Api_GetCurrentPrincipal_ReadsTheSignedInPrincipalOrNobody_Principal,
  Tests_Web_Api_Requests_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOneInSettingsReplies_Runtime,
  Tests_Web_Api_Requests_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOneInSettingsReplies_System,
  Tests_Web_Api_Requests_LeavesTheCsrfHeaderOffWhenTheCookieIsMissing_Logout,
  Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Login,
  Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Logout,
  Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Status,
  Tests_Web_Api_Respond_Index,
  Tests_Web_Api_Respond_Init,
  Tests_Web_Api_Respond_Path,
  Tests_Web_Api_Respond_Replies,
  Tests_Web_Api_Respond_Reply_Current,
  Tests_Web_Api_Respond_Returns,
  Tests_Web_Api_SentAt_Index,
  Tests_Web_Api_SentAt_Request,
  Tests_Web_Api_SentAt_Returns,
  Tests_Web_Api_SentRequests,
  Tests_Web_Api_StartUpdate_SendsOnlyTheChoicesThatWereMade_Bodies,
} from '@/types/tests/web/api.test.d.ts';

/**
 * API - Sent Requests.
 *
 * Every request the stubbed fetch received during the current test, in the
 * order they were sent.
 *
 * @since 1.2.4
 */
const sentRequests: Tests_Web_Api_SentRequests = [];

/**
 * API - Respond.
 *
 * Replaces fetch with a stub that records each request and answers it with
 * the next queued reply.
 *
 * @param {Tests_Web_Api_Respond_Replies} replies - Replies.
 *
 * @returns {Tests_Web_Api_Respond_Returns}
 *
 * @since 1.2.4
 */
function respond(replies: Tests_Web_Api_Respond_Replies): Tests_Web_Api_Respond_Returns {
  let index: Tests_Web_Api_Respond_Index = 0;
  const fetchMock: Tests_Web_Api_Respond_Returns = vi.fn((path: Tests_Web_Api_Respond_Path, init: Tests_Web_Api_Respond_Init) => {
    const reply: Tests_Web_Api_Respond_Reply_Current = replies[index];

    index += 1;

    sentRequests.push({
      init,
      path,
    });

    if (reply === undefined) {
      return Promise.reject(new Error('No reply was queued.'));
    }

    return Promise.resolve(new Response((reply['body'] === null) ? null : JSON.stringify(reply['body']), {
      headers: reply['headers'] ?? {},
      status: reply['status'],
    }));
  });

  sentRequests.length = 0;

  vi.stubGlobal('fetch', fetchMock);

  return fetchMock;
}

/**
 * API - Sent At.
 *
 * Returns one recorded request by its position, failing the test when it
 * was never sent.
 *
 * @param {Tests_Web_Api_SentAt_Index} index - Index.
 *
 * @returns {Tests_Web_Api_SentAt_Returns}
 *
 * @since 1.2.4
 */
function sentAt(index: Tests_Web_Api_SentAt_Index): Tests_Web_Api_SentAt_Returns {
  const request: Tests_Web_Api_SentAt_Request = sentRequests[index];

  if (request === undefined) {
    throw new Error(`Request ${String(index)} was never sent.`);
  }

  return request;
}

/**
 * API - Fire Event.
 *
 * Calls the listener the live stream registered for one event name, as the
 * browser would when that event arrives.
 *
 * @param {Tests_Web_Api_FireEvent_Source} source - Source.
 * @param {Tests_Web_Api_FireEvent_Name}   name   - Name.
 * @param {Tests_Web_Api_FireEvent_Data}   data   - Data.
 *
 * @returns {Tests_Web_Api_FireEvent_Returns}
 *
 * @since 1.2.4
 */
function fireEvent(source: Tests_Web_Api_FireEvent_Source, name: Tests_Web_Api_FireEvent_Name, data: Tests_Web_Api_FireEvent_Data): Tests_Web_Api_FireEvent_Returns {
  const call: Tests_Web_Api_FireEvent_Call = source['addEventListener'].mock.calls.find((candidate) => candidate[0] === name);

  if (call === undefined || typeof call[1] !== 'function') {
    throw new Error(`No listener was registered for "${name}".`);
  }

  call[1]({ data });

  return;
}

afterEach(() => {
  vi.unstubAllGlobals();

  vi.restoreAllMocks();

  return;
});

/**
 * API - Requests.
 *
 * Checks that reads go out as plain GET requests and changes carry a JSON
 * body and the CSRF token from the cookie.
 *
 * @since 1.2.4
 */
describe('requests', () => {
  it('sends json with the csrf token and validates the reply', async () => {
    vi.stubGlobal('document', {
      cookie: 'theme=dark; outpost_csrf=token%20value',
    });

    respond([
      {
        body: { claimRequired: false },
        status: 200,
      },
      {
        body: {
          challenge: 'challenge-1',
          expiresAt: '2026-06-01T12:00:00.000Z',
          status: 'second_factor_required',
        },
        status: 200,
      },
      {
        body: null,
        status: 204,
      },
    ]);

    expect(await getSetupStatus()).toStrictEqual({ claimRequired: false });

    expect(await login({
      password: 'fixture-password',
      username: '  admin  ',
    })).toMatchObject({ status: 'second_factor_required' });

    await logout();

    const status: Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Status = sentAt(0);
    const loginRequest: Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Login = sentAt(1);
    const logoutRequest: Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Logout = sentAt(2);

    expect(status['path']).toBe('/api/v1/setup/status');

    expect(status['init']).toMatchObject({
      credentials: 'same-origin',
      method: 'GET',
    });

    expect(status['init']['headers'].has('X-CSRF-Token')).toBe(false);

    expect(loginRequest['init']['method']).toBe('POST');

    expect(loginRequest['init']['body']).toBe(JSON.stringify({
      password: 'fixture-password',
      username: 'admin',
    }));

    expect(loginRequest['init']['headers'].get('X-CSRF-Token')).toBe('token value');

    expect(loginRequest['init']['headers'].get('Content-Type')).toBe('application/json');

    expect(logoutRequest['init']['headers'].has('Content-Type')).toBe(false);

    return;
  });

  it('accepts a volume backup limit of 1 TiB and rejects a larger one in settings replies', async () => {
    vi.stubGlobal('document', {
      cookie: '',
    });

    const runtime: Tests_Web_Api_Requests_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOneInSettingsReplies_Runtime = {
      cleanup: true,
      healthTimeoutSeconds: 900,
      labelMode: 'opt-out',
      monitorOnly: false,
      runOnStart: false,
      schedule: '0 0 4 * * *',
      settleSeconds: 10,
      stopTimeoutSeconds: 30,
      volumeBackupMaxMib: 1048576,
    };
    const system: Tests_Web_Api_Requests_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOneInSettingsReplies_System = {
      dataDirectory: '/config',
      dockerHost: 'unix:///var/run/docker.sock',
      timeZone: 'UTC',
    };

    respond([
      {
        body: {
          runtime,
          system,
        },
        status: 200,
      },
      {
        body: {
          runtime: {
            ...runtime,
            volumeBackupMaxMib: 1048577,
          },
          system,
        },
        status: 200,
      },
    ]);

    expect((await getSettings())['runtime']['volumeBackupMaxMib']).toBe(1048576);

    await expect(getSettings()).rejects.toThrow();

    return;
  });

  it('leaves the csrf header off when the cookie is missing', async () => {
    vi.stubGlobal('document', {
      cookie: '',
    });

    respond([{
      body: null,
      status: 204,
    }]);

    await logout();

    const logoutRequest: Tests_Web_Api_Requests_LeavesTheCsrfHeaderOffWhenTheCookieIsMissing_Logout = sentAt(0);

    expect(logoutRequest['init']['headers'].has('X-CSRF-Token')).toBe(false);

    return;
  });

  return;
});

/**
 * API - Errors.
 *
 * Checks how failed requests become errors, and which message a form shows
 * next to a field or in its banner.
 *
 * @since 1.2.4
 */
describe('errors', () => {
  it('turns error envelopes into field messages', async () => {
    vi.stubGlobal('document', {
      cookie: '',
    });

    respond([
      {
        body: {
          error: {
            code: 'invalid_input',
            issues: [{
              field: 'code',
              message: 'Enter the six digit code.',
              path: ['code'],
            }],
            message: 'The request was invalid.',
          },
        },
        status: 422,
      },
      {
        body: 'upstream exploded',
        status: 502,
      },
    ]);

    const caught: Tests_Web_Api_Errors_TurnsErrorEnvelopesIntoFieldMessages_Caught = await submitSecondFactor('challenge-1', ' 12 ').catch((error) => error);
    const plain: Tests_Web_Api_Errors_TurnsErrorEnvelopesIntoFieldMessages_Plain = await logout().catch((error) => error);

    expect(caught).toBeInstanceOf(ApiError);

    expect(caught).toMatchObject({
      code: 'invalid_input',
      message: 'The request was invalid.',
      name: 'ApiError',
      status: 422,
    });

    expect(plain).toMatchObject({
      code: 'request_failed',
      issues: [],
      message: 'Request failed with status 502.',
      status: 502,
    });

    expect(issueFor(caught, 'code')).toBe('Enter the six digit code.');

    expect(issueFor(caught, 'password')).toBe('');

    expect(issueFor(new Error('Offline'), 'code')).toBe('');

    expect(summaryFor(caught, ['code'], 'Something went wrong.')).toBe('');

    expect(summaryFor(caught, ['password'], 'Something went wrong.')).toBe('The request was invalid.');

    expect(summaryFor(null, [], 'Something went wrong.')).toBe('');

    expect(summaryFor(undefined, [], 'Something went wrong.')).toBe('');

    expect(summaryFor(new DOMException('Closed', 'NotAllowedError'), [], 'Something went wrong.')).toBe('The passkey prompt was closed before it finished.');

    expect(summaryFor(new DOMException('Exists', 'InvalidStateError'), [], 'Something went wrong.')).toBe('This device already has a passkey for this account.');

    expect(summaryFor('broken', [], 'Something went wrong.')).toBe('Something went wrong.');

    return;
  });

  return;
});

/**
 * API - Get Current Principal.
 *
 * Checks that a signed-out visitor reads as nobody, while other failures
 * still surface as errors.
 *
 * @since 1.2.4
 */
describe('getCurrentPrincipal', () => {
  it('reads the signed in principal or nobody', async () => {
    respond([
      {
        body: {},
        status: 401,
      },
      {
        body: {
          authenticationType: 'session',
          id: 'principal-1',
          username: 'admin',
        },
        status: 200,
      },
      {
        body: {},
        status: 500,
      },
    ]);

    expect(await getCurrentPrincipal()).toBeNull();

    const principal: Tests_Web_Api_GetCurrentPrincipal_ReadsTheSignedInPrincipalOrNobody_Principal = await getCurrentPrincipal();

    expect(principal).toStrictEqual({
      authenticationType: 'session',
      id: 'principal-1',
      username: 'admin',
    });

    await expect(getCurrentPrincipal()).rejects.toThrow('Request failed with status 500.');

    return;
  });

  return;
});

/**
 * API - Start Update.
 *
 * Checks the body sent when a check or update is started for everything or
 * for one container, with and without rollback.
 *
 * @since 1.2.4
 */
describe('startUpdate', () => {
  it('sends only the choices that were made', async () => {
    vi.stubGlobal('document', {
      cookie: '',
    });

    respond(Array.from({ length: 5 }, () => ({
      body: { started: true },
      status: 200,
    })));

    expect(await startCheck()).toStrictEqual({ started: true });

    await startCheck('web');

    await startUpdate();

    await startUpdate(undefined, false);

    await startUpdate('web');

    const bodies: Tests_Web_Api_StartUpdate_SendsOnlyTheChoicesThatWereMade_Bodies = sentRequests.map((request) => [
      request['path'],
      JSON.parse(request['init']['body'] ?? 'null'),
    ]);

    expect(bodies).toStrictEqual([
      [
        '/api/v1/checks',
        {},
      ],
      [
        '/api/v1/checks',
        { containerId: 'web' },
      ],
      [
        '/api/v1/updates',
        {},
      ],
      [
        '/api/v1/updates',
        { rollback: false },
      ],
      [
        '/api/v1/updates',
        {
          containerId: 'web',
          rollback: true,
        },
      ],
    ]);

    return;
  });

  return;
});

/**
 * API - Download Backup Export.
 *
 * Checks that the export is saved under the server's file name, or a dated
 * fallback name, and that the temporary link is released.
 *
 * @since 1.2.4
 */
describe('downloadBackupExport', () => {
  it('saves the export under the server filename', async () => {
    const link: Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_Link = {
      click: vi.fn(),
      download: '',
      href: '',
    };
    const revokeObjectUrl: Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_RevokeObjectUrl = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);

    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:export-1');

    vi.stubGlobal('document', {
      cookie: '',
      createElement: () => link,
    });

    const sections: Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_Sections = {
      accessTokens: false,
      notifications: false,
      registries: false,
      settings: true,
    };

    respond([
      {
        body: { sections: [] },
        headers: { 'Content-Disposition': 'attachment; filename="outpost-backup.json"' },
        status: 200,
      },
      {
        body: { sections: [] },
        status: 200,
      },
      {
        body: {},
        status: 403,
      },
    ]);

    await downloadBackupExport(sections, 'grant-1');

    expect(link).toMatchObject({
      download: 'outpost-backup.json',
      href: 'blob:export-1',
    });

    expect(link['click']).toHaveBeenCalledOnce();

    expect(revokeObjectUrl).toHaveBeenCalledWith('blob:export-1');

    await downloadBackupExport(sections, 'grant-1');

    expect(link['download']).toBe(`outpost-export-${new Date().toISOString().slice(0, 10)}.json`);

    await expect(downloadBackupExport(sections, 'grant-1')).rejects.toThrow('Request failed with status 403.');

    return;
  });

  return;
});

/**
 * API - Connect Events.
 *
 * Checks that the live stream reports reconnects and a closed stream, skips
 * events it cannot read, and closes when asked.
 *
 * @since 1.2.4
 */
describe('connectEvents', () => {
  it('reports reconnects and closed streams', () => {
    const source: Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Source = {
      addEventListener: vi.fn(),
      close: vi.fn(),
      readyState: 0,
    };
    const eventSource: Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_EventSource = vi.fn(function createEventSource() {
      return source;
    });

    Reflect.set(eventSource, 'CLOSED', 2);

    vi.stubGlobal('EventSource', eventSource);

    const handlers: Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Handlers = {
      onCheck: vi.fn(),
      onClosed: vi.fn(),
      onReconnect: vi.fn(),
      onState: vi.fn(),
    };
    const close: Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Close = connectEvents(handlers);

    expect(eventSource).toHaveBeenCalledWith('/api/v1/events');

    fireEvent(source, 'open', '');

    expect(handlers['onReconnect']).not.toHaveBeenCalled();

    fireEvent(source, 'open', '');

    expect(handlers['onReconnect']).toHaveBeenCalledOnce();

    fireEvent(source, 'state', 'not json');

    fireEvent(source, 'check', '{"id":1}');

    expect(handlers['onState']).not.toHaveBeenCalled();

    expect(handlers['onCheck']).not.toHaveBeenCalled();

    fireEvent(source, 'error', '');

    expect(handlers['onClosed']).not.toHaveBeenCalled();

    Reflect.set(source, 'readyState', 2);

    fireEvent(source, 'error', '');

    expect(handlers['onClosed']).toHaveBeenCalledOnce();

    close();

    expect(source['close']).toHaveBeenCalledOnce();

    return;
  });

  return;
});
