import type { JsonWebKey, KeyPairKeyObjectResult } from 'node:crypto';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import type { ReadableStreamDefaultReader } from 'node:stream/web';
import type { TextDecoder } from 'node:util';

import type { DockerContainerInspect, DockerContainerSummary } from 'outpost-package-docker-engine';
import type { Mock, MockInstance } from 'vitest';

import type { Runner as History } from '../../history.js';
import type { Runner as State } from '../../lib/state.js';
import type { Runner as Scheduler } from '../../scheduler.js';
import type {
  Lib_Backup_Document,
  Lib_Backup_ExportSections,
} from '../lib/backup.d.ts';
import type {
  Lib_Notifications_App,
  Lib_Notifications_Notification,
  Lib_Notifications_Result,
  Lib_Notifications_Target,
} from '../lib/notifications.d.ts';
import type { Lib_State_Runner_GetAdministrator_Returns } from '../lib/state.d.ts';
import type {
  Shared_CheckTrigger,
  Shared_CycleAction,
  Shared_PersonalAccessTokenScopes,
  Shared_PersonalAccessTokenSummary,
} from '../shared.d.ts';

/**
 * Tests - App - Account Security - Changes The Password And Username.
 *
 * @since 1.0.0
 */
export type Tests_App_AccountSecurity_ChangesThePasswordAndUsername_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_AccountSecurity_ChangesThePasswordAndUsername_OtherBrowser = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Account Security - Lists What A Lost Key Removed Until It Is Dismissed.
 *
 * @since 1.0.0
 */
export type Tests_App_AccountSecurity_ListsWhatALostKeyRemovedUntilItIsDismissed_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_AccountSecurity_ListsWhatALostKeyRemovedUntilItIsDismissed_Administrator = Lib_State_Runner_GetAdministrator_Returns;

export type Tests_App_AccountSecurity_ListsWhatALostKeyRemovedUntilItIsDismissed_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_App_AccountSecurity_ListsWhatALostKeyRemovedUntilItIsDismissed_RestartedClient = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Backup.
 *
 * @since 1.1.0
 */
export type Tests_App_Backup_Client = Tests_App_CreateClient_Returns_Client;
export type Tests_App_Backup_OtherClient = Tests_App_CreateClient_Returns_Client;
export type Tests_App_Backup_ApiClient = Tests_App_CreateClient_Returns_Client;
export type Tests_App_Backup_Response = Tests_App_CreateClient_Request_Returns_Response;
export type Tests_App_Backup_Grant = string;
export type Tests_App_Backup_Sections = Lib_Backup_ExportSections;
export type Tests_App_Backup_Serialized = string;
export type Tests_App_Backup_Document = Lib_Backup_Document;
export type Tests_App_Backup_CreatedToken = Tests_App_CreateToken_Returns_Created;
export type Tests_App_Backup_Administrator = Lib_State_Runner_GetAdministrator_Returns;
export type Tests_App_Backup_TotpSecret = string;
export type Tests_App_Backup_TotpStep = number;
export type Tests_App_Backup_TotpCode = string;

/**
 * Tests - App - Claim.
 *
 * @since 1.0.0
 */
export type Tests_App_Claim_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_Claim_RunningHarness = Tests_App_StartHarness_Returns_Harness;

export type Tests_App_Claim_Returns = Tests_App_CreateClient_Request_Returns;

export type Tests_App_Claim_SetupClaim_Code = string;

export type Tests_App_Claim_SetupClaim_ExpiresAt = string;

export type Tests_App_Claim_SetupClaim = {
  code: Tests_App_Claim_SetupClaim_Code;
  expiresAt: Tests_App_Claim_SetupClaim_ExpiresAt;
} | undefined;

/**
 * Tests - App.
 *
 * @since 1.0.0
 */
export type Tests_App_Container = DockerContainerSummary;

export type Tests_App_Containers = Tests_App_Container[];

export type Tests_App_ContainerInspect = DockerContainerInspect;

export type Tests_App_ContainerInspects = Tests_App_ContainerInspect[];

export type Tests_App_ProxyHeaders = Record<string, string>;

export type Tests_App_BaseDirectory = string;

export type Tests_App_Harness = Tests_App_StartHarness_Returns_Harness | undefined;

/**
 * Tests - App - Create Assertion.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateAssertion_Authenticator = Tests_App_CreateAuthenticator_Returns_Authenticator;

export type Tests_App_CreateAssertion_Options = Record<string, unknown>;

export type Tests_App_CreateAssertion_Origin = string;

export type Tests_App_CreateAssertion_RpId = string;

export type Tests_App_CreateAssertion_Returns_AuthenticatorAttachment = string;

export type Tests_App_CreateAssertion_Returns_ClientExtensionResults = Record<string, unknown>;

export type Tests_App_CreateAssertion_Returns_Id = string;

export type Tests_App_CreateAssertion_Returns_RawId = string;

export type Tests_App_CreateAssertion_Returns_Response_AuthenticatorData = string;

export type Tests_App_CreateAssertion_Returns_Response_ClientDataJson = string;

export type Tests_App_CreateAssertion_Returns_Response_Signature = string;

export type Tests_App_CreateAssertion_Returns_Response_UserHandle = string;

export type Tests_App_CreateAssertion_Returns_Response = {
  authenticatorData: Tests_App_CreateAssertion_Returns_Response_AuthenticatorData;
  clientDataJSON: Tests_App_CreateAssertion_Returns_Response_ClientDataJson;
  signature: Tests_App_CreateAssertion_Returns_Response_Signature;
  userHandle: Tests_App_CreateAssertion_Returns_Response_UserHandle;
};

export type Tests_App_CreateAssertion_Returns_Type = string;

export type Tests_App_CreateAssertion_Returns = {
  authenticatorAttachment: Tests_App_CreateAssertion_Returns_AuthenticatorAttachment;
  clientExtensionResults: Tests_App_CreateAssertion_Returns_ClientExtensionResults;
  id: Tests_App_CreateAssertion_Returns_Id;
  rawId: Tests_App_CreateAssertion_Returns_RawId;
  response: Tests_App_CreateAssertion_Returns_Response;
  type: Tests_App_CreateAssertion_Returns_Type;
};

export type Tests_App_CreateAssertion_AuthenticatorData = Buffer;

export type Tests_App_CreateAssertion_ClientData = Buffer;

export type Tests_App_CreateAssertion_Signature = Buffer;

/**
 * Tests - App - Create Authenticator.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateAuthenticator_Returns_CredentialId = Buffer;

export type Tests_App_CreateAuthenticator_Returns_KeyPair = KeyPairKeyObjectResult;

export type Tests_App_CreateAuthenticator_Returns_SignCount = number;

export type Tests_App_CreateAuthenticator_Returns_UserHandle = string;

export type Tests_App_CreateAuthenticator_Returns_Authenticator = {
  credentialId: Tests_App_CreateAuthenticator_Returns_CredentialId;
  keyPair: Tests_App_CreateAuthenticator_Returns_KeyPair;
  signCount: Tests_App_CreateAuthenticator_Returns_SignCount;
  userHandle: Tests_App_CreateAuthenticator_Returns_UserHandle;
};

export type Tests_App_CreateAuthenticator_Returns = Tests_App_CreateAuthenticator_Returns_Authenticator;

export type Tests_App_CreateAuthenticator_KeyPair = KeyPairKeyObjectResult;

/**
 * Tests - App - Create Authenticator Data.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateAuthenticatorData_RpId = string;

export type Tests_App_CreateAuthenticatorData_Flags = number;

export type Tests_App_CreateAuthenticatorData_SignCount = number;

export type Tests_App_CreateAuthenticatorData_Attested = Buffer;

export type Tests_App_CreateAuthenticatorData_Returns = Buffer;

export type Tests_App_CreateAuthenticatorData_Counter = Buffer;

/**
 * Tests - App - Create Client.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateClient_BaseUrl = string;

export type Tests_App_CreateClient_DefaultHeaders = Record<string, string>;

export type Tests_App_CreateClient_Cookies = Map<string, string>;

export type Tests_App_CreateClient_Returns_Client = {
  cookies: Tests_App_CreateClient_Cookies;
  request: Tests_App_CreateClient_Request;
};

export type Tests_App_CreateClient_Returns = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Create Client - Request.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateClient_Request_Method = string;

export type Tests_App_CreateClient_Request_Path = string;

export type Tests_App_CreateClient_Request_Body = unknown;

export type Tests_App_CreateClient_Request_Headers = Record<string, string>;

export type Tests_App_CreateClient_Request_Returns_Body = unknown;

export type Tests_App_CreateClient_Request_Returns_Headers = Headers;

export type Tests_App_CreateClient_Request_Returns_Status = number;

export type Tests_App_CreateClient_Request_Returns_Response = {
  body: Tests_App_CreateClient_Request_Returns_Body;
  headers: Tests_App_CreateClient_Request_Returns_Headers;
  status: Tests_App_CreateClient_Request_Returns_Status;
};

export type Tests_App_CreateClient_Request_Returns = Promise<Tests_App_CreateClient_Request_Returns_Response>;

export type Tests_App_CreateClient_Request = (method: Tests_App_CreateClient_Request_Method, path: Tests_App_CreateClient_Request_Path, body?: Tests_App_CreateClient_Request_Body, headers?: Tests_App_CreateClient_Request_Headers) => Tests_App_CreateClient_Request_Returns;

export type Tests_App_CreateClient_Request_RequestHeaders = Headers;

export type Tests_App_CreateClient_Request_Response = Response;

export type Tests_App_CreateClient_Request_Pair = string;

export type Tests_App_CreateClient_Request_Name = string;

export type Tests_App_CreateClient_Request_Value = string;

export type Tests_App_CreateClient_Request_Text = string;

/**
 * Tests - App - Create Registration.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateRegistration_Authenticator = Tests_App_CreateAuthenticator_Returns_Authenticator;

export type Tests_App_CreateRegistration_Options = Record<string, unknown>;

export type Tests_App_CreateRegistration_Origin = string;

export type Tests_App_CreateRegistration_Returns_AuthenticatorAttachment = string;

export type Tests_App_CreateRegistration_Returns_ClientExtensionResults = Record<string, unknown>;

export type Tests_App_CreateRegistration_Returns_Id = string;

export type Tests_App_CreateRegistration_Returns_RawId = string;

export type Tests_App_CreateRegistration_Returns_Response_AttestationObject = string;

export type Tests_App_CreateRegistration_Returns_Response_ClientDataJson = string;

export type Tests_App_CreateRegistration_Returns_Response_Transports = string[];

export type Tests_App_CreateRegistration_Returns_Response = {
  attestationObject: Tests_App_CreateRegistration_Returns_Response_AttestationObject;
  clientDataJSON: Tests_App_CreateRegistration_Returns_Response_ClientDataJson;
  transports: Tests_App_CreateRegistration_Returns_Response_Transports;
};

export type Tests_App_CreateRegistration_Returns_Type = string;

export type Tests_App_CreateRegistration_Returns = {
  authenticatorAttachment: Tests_App_CreateRegistration_Returns_AuthenticatorAttachment;
  clientExtensionResults: Tests_App_CreateRegistration_Returns_ClientExtensionResults;
  id: Tests_App_CreateRegistration_Returns_Id;
  rawId: Tests_App_CreateRegistration_Returns_RawId;
  response: Tests_App_CreateRegistration_Returns_Response;
  type: Tests_App_CreateRegistration_Returns_Type;
};

export type Tests_App_CreateRegistration_PublicKey = JsonWebKey;

export type Tests_App_CreateRegistration_CredentialIdLength = Buffer;

export type Tests_App_CreateRegistration_Attested = Buffer;

export type Tests_App_CreateRegistration_AuthenticatorData = Buffer;

export type Tests_App_CreateRegistration_AttestationObject = Buffer;

export type Tests_App_CreateRegistration_ClientData = Buffer;

/**
 * Tests - App - Create Token.
 *
 * @since 1.0.0
 */
export type Tests_App_CreateToken_RunningHarness = Tests_App_StartHarness_Returns_Harness;

export type Tests_App_CreateToken_Name = string;

export type Tests_App_CreateToken_Scopes = Shared_PersonalAccessTokenScopes;

export type Tests_App_CreateToken_Returns_PersonalAccessToken = string;

export type Tests_App_CreateToken_Returns_Token = Shared_PersonalAccessTokenSummary;

export type Tests_App_CreateToken_Returns_Created = {
  personalAccessToken: Tests_App_CreateToken_Returns_PersonalAccessToken;
  token: Tests_App_CreateToken_Returns_Token;
};

export type Tests_App_CreateToken_Returns = Tests_App_CreateToken_Returns_Created;

export type Tests_App_CreateToken_Token = Tests_App_CreateToken_Returns_Created | undefined;

/**
 * Tests - App - Dashboard API - Ends Streams For Revoked Callers.
 *
 * @since 1.0.0
 */
export type Tests_App_DashboardApi_EndsStreamsForRevokedCallers_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_EndsStreamsForRevokedCallers_Reader = Tests_App_CreateToken_Returns_Created;

export type Tests_App_DashboardApi_EndsStreamsForRevokedCallers_TokenEvents = Tests_App_OpenEvents_Returns_Stream;

export type Tests_App_DashboardApi_EndsStreamsForRevokedCallers_SessionEvents = Tests_App_OpenEvents_Returns_Stream;

/**
 * Tests - App - Dashboard API - Leaves The Event Stream Out Of Request Timing.
 *
 * @since 1.1.0
 */
export type Tests_App_DashboardApi_LeavesTheEventStreamOutOfRequestTiming_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_LeavesTheEventStreamOutOfRequestTiming_Write = MockInstance<typeof process.stdout.write>;

export type Tests_App_DashboardApi_LeavesTheEventStreamOutOfRequestTiming_Events = Tests_App_OpenEvents_Returns_Stream;

/**
 * Tests - App - Dashboard API - Lists A Saved Path That Is No Longer Mounted, Clears It, And Keeps Choices For Containers That Are Gone.
 *
 * @since 1.3.0
 */
export type Tests_App_DashboardApi_ListsASavedPathThatIsNoLongerMountedClearsItAndKeepsChoicesForContainersThatAreGone_Inspects = Tests_App_ContainerInspects;

export type Tests_App_DashboardApi_ListsASavedPathThatIsNoLongerMountedClearsItAndKeepsChoicesForContainersThatAreGone_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_ListsASavedPathThatIsNoLongerMountedClearsItAndKeepsChoicesForContainersThatAreGone_StaleMount = Record<string, unknown>;

/**
 * Tests - App - Dashboard API - Reads And Saves Backup Volumes Of A Container Named Like A Built In Object Property.
 *
 * @since 1.3.0
 */
export type Tests_App_DashboardApi_ReadsAndSavesBackupVolumesOfAContainerNamedLikeABuiltInObjectProperty_Client = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Dashboard API - Reads And Saves The Backup Volumes Setting Of One Container.
 *
 * @since 1.3.0
 */
export type Tests_App_DashboardApi_ReadsAndSavesTheBackupVolumesSettingOfOneContainer_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_ReadsAndSavesTheBackupVolumesSettingOfOneContainer_Reader = Tests_App_CreateToken_Returns_Created;

/**
 * Tests - App - Dashboard API - Refuses A New Container Past The 1000-Container Limit With A Clear Message.
 *
 * @since 1.3.0
 */
export type Tests_App_DashboardApi_RefusesANewContainerPastThe1000ContainerLimitWithAClearMessage_ExtraNames = string[];

export type Tests_App_DashboardApi_RefusesANewContainerPastThe1000ContainerLimitWithAClearMessage_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_RefusesANewContainerPastThe1000ContainerLimitWithAClearMessage_Message = string;

/**
 * Tests - App - Dashboard API - Reports Docker Failures.
 *
 * @since 1.0.0
 */
export type Tests_App_DashboardApi_ReportsDockerFailures_Client = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Dashboard API - Runs One Check At A Time.
 *
 * @since 1.0.0
 */
export type Tests_App_DashboardApi_RunsOneCheckAtATime_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_RunsOneCheckAtATime_Reader = Tests_App_CreateToken_Returns_Created;

export type Tests_App_DashboardApi_RunsOneCheckAtATime_Runner = Tests_App_CreateToken_Returns_Created;

export type Tests_App_DashboardApi_RunsOneCheckAtATime_Automation = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Dashboard API - Serves Data To Sessions And Status Tokens.
 *
 * @since 1.0.0
 */
export type Tests_App_DashboardApi_ServesDataToSessionsAndStatusTokens_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_ServesDataToSessionsAndStatusTokens_Reader = Tests_App_CreateToken_Returns_Created;

export type Tests_App_DashboardApi_ServesDataToSessionsAndStatusTokens_Runner = Tests_App_CreateToken_Returns_Created;

export type Tests_App_DashboardApi_ServesDataToSessionsAndStatusTokens_Anonymous = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_ServesDataToSessionsAndStatusTokens_Settings = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_DashboardApi_ServesDataToSessionsAndStatusTokens_UpdatedSettings = Tests_App_CreateClient_Request_Returns_Response;

/**
 * Tests - App - Dashboard API - Stores Only The Paths The Label Does Not Already Set.
 *
 * @since 1.3.0
 */
export type Tests_App_DashboardApi_StoresOnlyThePathsTheLabelDoesNotAlreadySet_Client = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Dashboard API - Streams The State And Each Finished Check.
 *
 * @since 1.0.0
 */
export type Tests_App_DashboardApi_StreamsTheStateAndEachFinishedCheck_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_StreamsTheStateAndEachFinishedCheck_Events = Tests_App_OpenEvents_Returns_Stream;

export type Tests_App_DashboardApi_StreamsTheStateAndEachFinishedCheck_Opened = Tests_App_OpenEvents_ReadUntil_Returns_Received;

export type Tests_App_DashboardApi_StreamsTheStateAndEachFinishedCheck_Finished = Tests_App_OpenEvents_ReadUntil_Returns_Received;

export type Tests_App_DashboardApi_StreamsTheStateAndEachFinishedCheck_NamedEvents = Tests_App_ParseEvents_ServerSentEvents;

/**
 * Tests - App - Dashboard API - Turns Debug Logging On And Off.
 *
 * @since 1.1.0
 */
export type Tests_App_DashboardApi_TurnsDebugLoggingOnAndOff_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_DashboardApi_TurnsDebugLoggingOnAndOff_Reader = Tests_App_CreateToken_Returns_Created;

/**
 * Tests - App - Encode Cbor.
 *
 * @since 1.0.0
 */
export type Tests_App_EncodeCbor_Value = number | string | Uint8Array | Map<Tests_App_EncodeCbor_Value, Tests_App_EncodeCbor_Value>;

export type Tests_App_EncodeCbor_Returns = Buffer;

export type Tests_App_EncodeCbor_Bytes = Buffer;

export type Tests_App_EncodeCbor_Entry = [Tests_App_EncodeCbor_Value, Tests_App_EncodeCbor_Value];

export type Tests_App_EncodeCbor_Entries = Tests_App_EncodeCbor_Entry[];

/**
 * Tests - App - Encode Cbor Head.
 *
 * @since 1.0.0
 */
export type Tests_App_EncodeCborHead_MajorType = number;

export type Tests_App_EncodeCborHead_Length = number;

export type Tests_App_EncodeCborHead_Returns = Buffer;

export type Tests_App_EncodeCborHead_Head = Buffer;

/**
 * Tests - App - Errors And The Dashboard Page - Answers Malformed Requests With The Error Envelope.
 *
 * @since 1.0.0
 */
export type Tests_App_ErrorsAndTheDashboardPage_AnswersMalformedRequestsWithTheErrorEnvelope_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_ErrorsAndTheDashboardPage_AnswersMalformedRequestsWithTheErrorEnvelope_Limited = Tests_App_CreateClient_Request_Returns_Response;

/**
 * Tests - App - Errors And The Dashboard Page - Answers The Container Health Check Without Authentication.
 *
 * @since 1.2.0
 */
export type Tests_App_ErrorsAndTheDashboardPage_AnswersTheContainerHealthCheckWithoutAuthentication_Client = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Errors And The Dashboard Page - Serves The Page For Every Dashboard Path.
 *
 * @since 1.0.0
 */
export type Tests_App_ErrorsAndTheDashboardPage_ServesThePageForEveryDashboardPath_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_ErrorsAndTheDashboardPage_ServesThePageForEveryDashboardPath_Page = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_ErrorsAndTheDashboardPage_ServesThePageForEveryDashboardPath_OldApi = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_ErrorsAndTheDashboardPage_ServesThePageForEveryDashboardPath_Asset = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_ErrorsAndTheDashboardPage_ServesThePageForEveryDashboardPath_Root = Tests_App_CreateClient_Request_Returns_Response;

/**
 * Tests - App - Notifications.
 *
 * @since 1.0.0
 */
export type Tests_App_Notifications_Mocks = {
  send: Mock<(app: Lib_Notifications_App, target: Lib_Notifications_Target, notification: Lib_Notifications_Notification) => Promise<Lib_Notifications_Result>>;
};

export type Tests_App_Notifications_Module = typeof import('../../lib/notifications.js');

export type Tests_App_Notifications_AddsEditsTestsAndRemovesDestinations_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_Notifications_AddsEditsTestsAndRemovesDestinations_Created = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Notifications_AddsEditsTestsAndRemovesDestinations_Events = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Notifications_AddsEditsTestsAndRemovesDestinations_NotificationId = string;

export type Tests_App_Notifications_AddsEditsTestsAndRemovesDestinations_Token = Tests_App_CreateToken_Returns;

export type Tests_App_Notifications_ClearsSavedOptionalSecretsExplicitly_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_Notifications_ClearsSavedOptionalSecretsExplicitly_Created = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Notifications_ClearsSavedOptionalSecretsExplicitly_NotificationId = string;

/**
 * Tests - App - Open Events.
 *
 * @since 1.0.0
 */
export type Tests_App_OpenEvents_BaseUrl = string;

export type Tests_App_OpenEvents_Headers = Record<string, string>;

export type Tests_App_OpenEvents_Returns_Stream = {
  close: Tests_App_OpenEvents_Close;
  readUntil: Tests_App_OpenEvents_ReadUntil;
  response: Tests_App_OpenEvents_Response;
};

export type Tests_App_OpenEvents_Returns = Promise<Tests_App_OpenEvents_Returns_Stream>;

export type Tests_App_OpenEvents_Controller = AbortController;

export type Tests_App_OpenEvents_Response = Response;

export type Tests_App_OpenEvents_Reader = ReadableStreamDefaultReader<Uint8Array>;

export type Tests_App_OpenEvents_Decoder = TextDecoder;

export type Tests_App_OpenEvents_Buffer_Closed = boolean;

export type Tests_App_OpenEvents_Buffer_Text = string;

export type Tests_App_OpenEvents_Buffer = {
  closed: Tests_App_OpenEvents_Buffer_Closed;
  text: Tests_App_OpenEvents_Buffer_Text;
};

/**
 * Tests - App - Open Events - Close.
 *
 * @since 1.0.0
 */
export type Tests_App_OpenEvents_Close_Returns = void;

export type Tests_App_OpenEvents_Close = () => Tests_App_OpenEvents_Close_Returns;

/**
 * Tests - App - Open Events - Read Until.
 *
 * @since 1.0.0
 */
export type Tests_App_OpenEvents_ReadUntil_Until_Received = Tests_App_ParseEvents_ServerSentEvents;

export type Tests_App_OpenEvents_ReadUntil_Until = (received: Tests_App_OpenEvents_ReadUntil_Until_Received) => boolean;

export type Tests_App_OpenEvents_ReadUntil_Returns_Closed = boolean;

export type Tests_App_OpenEvents_ReadUntil_Returns_Events = Tests_App_ParseEvents_ServerSentEvents;

export type Tests_App_OpenEvents_ReadUntil_Returns_Received = {
  closed: Tests_App_OpenEvents_ReadUntil_Returns_Closed;
  events: Tests_App_OpenEvents_ReadUntil_Returns_Events;
};

export type Tests_App_OpenEvents_ReadUntil_Returns = Promise<Tests_App_OpenEvents_ReadUntil_Returns_Received>;

export type Tests_App_OpenEvents_ReadUntil = (until: Tests_App_OpenEvents_ReadUntil_Until) => Tests_App_OpenEvents_ReadUntil_Returns;

export type Tests_App_OpenEvents_ReadUntil_Chunk_Done = boolean;

export type Tests_App_OpenEvents_ReadUntil_Chunk_Value = Uint8Array | undefined;

export type Tests_App_OpenEvents_ReadUntil_Chunk = {
  done: Tests_App_OpenEvents_ReadUntil_Chunk_Done;
  value?: Tests_App_OpenEvents_ReadUntil_Chunk_Value;
};

/**
 * Tests - App - Parse Events.
 *
 * @since 1.0.0
 */
export type Tests_App_ParseEvents_Text = string;

export type Tests_App_ParseEvents_ServerSentEvent_Comment = string;

export type Tests_App_ParseEvents_ServerSentEvent_Data = unknown;

export type Tests_App_ParseEvents_ServerSentEvent_Event = string;

export type Tests_App_ParseEvents_ServerSentEvent_Retry = string;

export type Tests_App_ParseEvents_ServerSentEvent = {
  comment?: Tests_App_ParseEvents_ServerSentEvent_Comment;
  data?: Tests_App_ParseEvents_ServerSentEvent_Data;
  event?: Tests_App_ParseEvents_ServerSentEvent_Event;
  retry?: Tests_App_ParseEvents_ServerSentEvent_Retry;
};

export type Tests_App_ParseEvents_ServerSentEvents = Tests_App_ParseEvents_ServerSentEvent[];

export type Tests_App_ParseEvents_Returns = Tests_App_ParseEvents_ServerSentEvents;

export type Tests_App_ParseEvents_Field = string;

export type Tests_App_ParseEvents_Value = string;

/**
 * Tests - App - Proxy Trust - Trusts Forwarded Headers Only From Private Senders.
 *
 * @since 1.0.0
 */
export type Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_Proxied = Tests_App_CreateClient_Returns_Client;

export type Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_TrustProxy_Address = string;

export type Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_TrustProxy_Hop = number;

export type Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_TrustProxy = (address: Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_TrustProxy_Address, hop: Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_TrustProxy_Hop) => boolean;

export type Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_Claimed = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_ProxyTrust_TrustsForwardedHeadersOnlyFromPrivateSenders_FailedAttempts = Tests_App_CreateClient_Request_Returns_Response[];

/**
 * Tests - App - Registries - Adds Edits And Removes Registry Sign Ins.
 *
 * @since 1.0.0
 */
export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_Created = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_RegistryId = string;

export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_Ghcr = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_GhcrId = string;

export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_Token = Tests_App_CreateToken_Returns;

export type Tests_App_Registries_AddsEditsAndRemovesRegistrySignIns_Automation = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Registries - Asks Again For A Password A Lost Key Removed.
 *
 * @since 1.0.0
 */
export type Tests_App_Registries_AsksAgainForAPasswordALostKeyRemoved_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_Registries_AsksAgainForAPasswordALostKeyRemoved_Created = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Registries_AsksAgainForAPasswordALostKeyRemoved_RegistryId = string;

export type Tests_App_Registries_AsksAgainForAPasswordALostKeyRemoved_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_App_Registries_AsksAgainForAPasswordALostKeyRemoved_RestartedClient = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Release Cycle.
 *
 * @since 1.0.0
 */
export type Tests_App_ReleaseCycle_RunningHarness = Tests_App_StartHarness_Returns_Harness;

export type Tests_App_ReleaseCycle_Returns = void;

export type Tests_App_ReleaseCycle_Release = Tests_App_StartHarness_Cycle_Release | undefined;

/**
 * Tests - App - Setup And Sign-in - Asks For A Second Factor And Limits Failures.
 *
 * @since 1.0.0
 */
export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Setup = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Secret = string;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Enabled = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_RecoveryCodes = unknown;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_PasswordStep = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Guesser = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_GuessedStep = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Guesses = Tests_App_CreateClient_Request_Returns_Response[];

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Attacker = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_FailedAttempts = Tests_App_CreateClient_Request_Returns_Response[];

export type Tests_App_SetupAndSignIn_AsksForASecondFactorAndLimitsFailures_Limited = Tests_App_CreateClient_Request_Returns_Response;

/**
 * Tests - App - Setup And Sign-in - Claims The First Account And Checks CSRF.
 *
 * @since 1.0.0
 */
export type Tests_App_SetupAndSignIn_ClaimsTheFirstAccountAndChecksCsrf_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_ClaimsTheFirstAccountAndChecksCsrf_Claimed = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_ClaimsTheFirstAccountAndChecksCsrf_SetCookies = string[];

/**
 * Tests - App - Setup And Sign-in - Keeps A Session Across A Restart.
 *
 * @since 1.0.0
 */
export type Tests_App_SetupAndSignIn_KeepsASessionAcrossARestart_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_KeepsASessionAcrossARestart_RestartedClient = Tests_App_CreateClient_Returns_Client;

/**
 * Tests - App - Setup And Sign-in - Limits Setup Codes And Refuses An Expired One.
 *
 * @since 1.0.0
 */
export type Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_Clock_Value = number;

export type Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_Clock = {
  value: Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_Clock_Value;
};

export type Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_SetupClaim = Tests_App_Claim_SetupClaim;

export type Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_Guesses = Tests_App_CreateClient_Request_Returns_Response[];

export type Tests_App_SetupAndSignIn_LimitsSetupCodesAndRefusesAnExpiredOne_Limited = Tests_App_CreateClient_Request_Returns_Response;

/**
 * Tests - App - Setup And Sign-in - Signs In With A Passkey Only On Its Hostname.
 *
 * @since 1.0.0
 */
export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_Authenticator = Tests_App_CreateAuthenticator_Returns_Authenticator;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_RegistrationOptions = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_CreationOptions = Record<string, unknown>;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_SignInOptions = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_RequestOptions = Record<string, unknown>;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_OtherHost = Tests_App_CreateClient_Returns_Client;

export type Tests_App_SetupAndSignIn_SignsInWithAPasskeyOnlyOnItsHostname_OtherOptions = Tests_App_CreateClient_Request_Returns_Response;

/**
 * Tests - App - Start Harness.
 *
 * @since 1.0.0
 */
export type Tests_App_StartHarness_Options_Now = () => number;

export type Tests_App_StartHarness_Options_WebRoot = string;

export type Tests_App_StartHarness_Options_SelfId = string;

export type Tests_App_StartHarness_Options_Containers = Tests_App_Containers;

export type Tests_App_StartHarness_Options_ContainerInspects = Tests_App_ContainerInspects;

export type Tests_App_StartHarness_Options = {
  containerInspects?: Tests_App_StartHarness_Options_ContainerInspects;
  containers?: Tests_App_StartHarness_Options_Containers;
  now?: Tests_App_StartHarness_Options_Now;
  selfId?: Tests_App_StartHarness_Options_SelfId;
  webRoot?: Tests_App_StartHarness_Options_WebRoot;
};

export type Tests_App_StartHarness_Returns_BaseUrl = string;

export type Tests_App_StartHarness_Returns_Harness = {
  baseUrl: Tests_App_StartHarness_Returns_BaseUrl;
  cycle: Tests_App_StartHarness_Cycle;
  docker: Tests_App_StartHarness_Docker;
  history: Tests_App_StartHarness_History;
  httpServer: Tests_App_StartHarness_HttpServer;
  scheduler: Tests_App_StartHarness_Scheduler;
  state: Tests_App_StartHarness_State;
};

export type Tests_App_StartHarness_Returns = Promise<Tests_App_StartHarness_Returns_Harness>;

export type Tests_App_StartHarness_DataDirectory = string;

export type Tests_App_StartHarness_State = State;

export type Tests_App_StartHarness_History = History;

export type Tests_App_StartHarness_Docker_Failing = boolean;

export type Tests_App_StartHarness_Docker = {
  failing: Tests_App_StartHarness_Docker_Failing;
};

export type Tests_App_StartHarness_Cycle_Call = {
  action: Shared_CycleAction;
  containerIds: string[] | undefined;
  rollback: boolean;
  source: Shared_CheckTrigger;
};

export type Tests_App_StartHarness_Cycle_Calls = Tests_App_StartHarness_Cycle_Call[];

export type Tests_App_StartHarness_Cycle_Release = () => void;

export type Tests_App_StartHarness_Cycle_Pending = Tests_App_StartHarness_Cycle_Release[];

export type Tests_App_StartHarness_Cycle = {
  calls: Tests_App_StartHarness_Cycle_Calls;
  pending: Tests_App_StartHarness_Cycle_Pending;
};

export type Tests_App_StartHarness_Scheduler = Scheduler;

export type Tests_App_StartHarness_HttpServer = Server;

export type Tests_App_StartHarness_Inspected = DockerContainerInspect | undefined;

export type Tests_App_StartHarness_Address = AddressInfo | string | null;

/**
 * Tests - App - Stop Harness.
 *
 * @since 1.0.0
 */
export type Tests_App_StopHarness_RunningHarness = Tests_App_StartHarness_Returns_Harness;

export type Tests_App_StopHarness_Returns = Promise<void>;

export type Tests_App_StopHarness_HttpServer = Server;

/**
 * Tests - App - Tokens - Creates Edits And Revokes Named Tokens.
 *
 * @since 1.0.0
 */
export type Tests_App_Tokens_CreatesEditsAndRevokesNamedTokens_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_Tokens_CreatesEditsAndRevokesNamedTokens_Created = Tests_App_CreateClient_Request_Returns_Response;

export type Tests_App_Tokens_CreatesEditsAndRevokesNamedTokens_TokenId = string;

/**
 * Tests - App - Wait For Idle.
 *
 * @since 1.0.0
 */
export type Tests_App_WaitForIdle_RunningHarness = Tests_App_StartHarness_Returns_Harness;

export type Tests_App_WaitForIdle_Returns = Promise<void>;

/**
 * Tests - App - Watchtower-style Endpoints - Needs A Token With The Matching Scope.
 *
 * @since 1.0.0
 */
export type Tests_App_WatchtowerStyleEndpoints_NeedsATokenWithTheMatchingScope_Client = Tests_App_CreateClient_Returns_Client;

export type Tests_App_WatchtowerStyleEndpoints_NeedsATokenWithTheMatchingScope_Reader = Tests_App_CreateToken_Returns_Created;

export type Tests_App_WatchtowerStyleEndpoints_NeedsATokenWithTheMatchingScope_Runner = Tests_App_CreateToken_Returns_Created;

export type Tests_App_WatchtowerStyleEndpoints_NeedsATokenWithTheMatchingScope_Scraper = Tests_App_CreateToken_Returns_Created;

export type Tests_App_WatchtowerStyleEndpoints_NeedsATokenWithTheMatchingScope_WrongToken = string;

export type Tests_App_WatchtowerStyleEndpoints_NeedsATokenWithTheMatchingScope_Metrics = Tests_App_CreateClient_Request_Returns_Response;
