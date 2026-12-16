import type {
  Mock,
  MockInstance,
} from 'vitest';

import type {
  Web_Api_Events_Close,
  Web_Api_Events_Handlers,
  Web_Api_Principal,
  Web_Api_Settings,
} from '../../web/api.d.ts';
import type { Web_Backup_ExportSections } from '../../web/backup.d.ts';

/**
 * API.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_SentRequest = {
  init: Tests_Web_Api_SentRequest_Init;
  path: string;
};

export type Tests_Web_Api_SentRequest_Init = {
  body?: string;
  credentials?: string;
  headers: Headers;
  method?: string;
};

export type Tests_Web_Api_SentRequests = Tests_Web_Api_SentRequest[];

export type Tests_Web_Api_Respond_Reply = {
  body: unknown;
  headers?: Record<string, string>;
  status: number;
};

export type Tests_Web_Api_Respond_Replies = Tests_Web_Api_Respond_Reply[];

export type Tests_Web_Api_Respond_Returns = Mock;

export type Tests_Web_Api_Respond_Index = number;

export type Tests_Web_Api_Respond_Reply_Current = Tests_Web_Api_Respond_Reply | undefined;

export type Tests_Web_Api_Respond_Path = string;

export type Tests_Web_Api_Respond_Init = Tests_Web_Api_SentRequest_Init;

export type Tests_Web_Api_SentAt_Index = number;

export type Tests_Web_Api_SentAt_Returns = Tests_Web_Api_SentRequest;

export type Tests_Web_Api_SentAt_Request = Tests_Web_Api_SentRequest | undefined;

export type Tests_Web_Api_FireEvent_Source = Tests_Web_Api_EventSourceStub;

export type Tests_Web_Api_FireEvent_Name = string;

export type Tests_Web_Api_FireEvent_Data = string;

export type Tests_Web_Api_FireEvent_Returns = void;

export type Tests_Web_Api_FireEvent_Call = unknown[] | undefined;

export type Tests_Web_Api_EventSourceStub = {
  addEventListener: Mock;
  close: Mock;
  readyState: number;
};

/**
 * API - Connect Events - Reports Reconnects And Closed Streams.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Source = Tests_Web_Api_EventSourceStub;

export type Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_EventSource = Mock;

export type Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Handlers = Web_Api_Events_Handlers;

export type Tests_Web_Api_ConnectEvents_ReportsReconnectsAndClosedStreams_Close = Web_Api_Events_Close;

/**
 * API - Download Backup Export - Saves The Export Under The Server Filename.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_Link = {
  click: Mock;
  download: string;
  href: string;
};

export type Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_RevokeObjectUrl = MockInstance;

export type Tests_Web_Api_DownloadBackupExport_SavesTheExportUnderTheServerFilename_Sections = Web_Backup_ExportSections;

/**
 * API - Errors - Turns Error Envelopes Into Field Messages.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_Errors_TurnsErrorEnvelopesIntoFieldMessages_Caught = unknown;

export type Tests_Web_Api_Errors_TurnsErrorEnvelopesIntoFieldMessages_Plain = unknown;

/**
 * API - Get Current Principal - Reads The Signed In Principal Or Nobody.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_GetCurrentPrincipal_ReadsTheSignedInPrincipalOrNobody_Principal = Web_Api_Principal | null;

/**
 * API - Requests - Accepts A Volume Backup Limit Of 1 TiB And Rejects A Larger One In Settings Replies.
 *
 * @since 1.3.0
 */
export type Tests_Web_Api_Requests_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOneInSettingsReplies_Runtime = Web_Api_Settings['runtime'];

export type Tests_Web_Api_Requests_AcceptsAVolumeBackupLimitOf1TiBAndRejectsALargerOneInSettingsReplies_System = Web_Api_Settings['system'];

/**
 * API - Requests - Leaves The Csrf Header Off When The Cookie Is Missing.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_Requests_LeavesTheCsrfHeaderOffWhenTheCookieIsMissing_Logout = Tests_Web_Api_SentRequest;

/**
 * API - Requests - Sends Json With The Csrf Token And Validates The Reply.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Status = Tests_Web_Api_SentRequest;

export type Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Login = Tests_Web_Api_SentRequest;

export type Tests_Web_Api_Requests_SendsJsonWithTheCsrfTokenAndValidatesTheReply_Logout = Tests_Web_Api_SentRequest;

/**
 * API - Start Update - Sends Only The Choices That Were Made.
 *
 * @since 1.2.4
 */
export type Tests_Web_Api_StartUpdate_SendsOnlyTheChoicesThatWereMade_Bodies = unknown[][];
