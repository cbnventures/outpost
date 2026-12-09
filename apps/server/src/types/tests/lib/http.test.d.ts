import type { Request } from 'express';
import type { z } from 'zod';

/**
 * Tests - Lib - HTTP - Cookies And Validation Issues - Points Each Validation Issue At Its Field.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data_Connection_Port = number;

export type Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data_Connection = {
  port: Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data_Connection_Port;
};

export type Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data_Username = string;

export type Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data = {
  connection: Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data_Connection;
  username: Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data_Username;
};

export type Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result = z.ZodSafeParseResult<Tests_Lib_Http_CookiesAndValidationIssues_PointsEachValidationIssueAtItsField_Result_Data>;

/**
 * Tests - Lib - HTTP - Create Request.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Http_CreateRequest_Options_Headers = Record<string, string>;

export type Tests_Lib_Http_CreateRequest_Options_Ip = string | undefined;

export type Tests_Lib_Http_CreateRequest_Options_Protocol = string;

export type Tests_Lib_Http_CreateRequest_Options_RemoteAddress = string | undefined;

export type Tests_Lib_Http_CreateRequest_Options = {
  headers: Tests_Lib_Http_CreateRequest_Options_Headers;
  ip: Tests_Lib_Http_CreateRequest_Options_Ip;
  protocol: Tests_Lib_Http_CreateRequest_Options_Protocol;
  remoteAddress: Tests_Lib_Http_CreateRequest_Options_RemoteAddress;
};

export type Tests_Lib_Http_CreateRequest_Returns = Request;

export type Tests_Lib_Http_CreateRequest_Headers = Record<string, string | undefined>;

export type Tests_Lib_Http_CreateRequest_Name = string;

export type Tests_Lib_Http_CreateRequest_Unknown = unknown;

export type Tests_Lib_Http_CreateRequest_Request = Request;

/**
 * Tests - Lib - HTTP - Own Address Per Request - Builds The Passkey Origin And RP ID From The Visitor Scheme And Host.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Http_OwnAddressPerRequest_BuildsThePasskeyOriginAndRpIdFromTheVisitorSchemeAndHost_Request = Request;

/**
 * Tests - Lib - HTTP - Own Address Per Request - Uses X Forwarded Host Only From A Trusted Proxy.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Http_OwnAddressPerRequest_UsesXForwardedHostOnlyFromATrustedProxy_Headers = Record<string, string>;
