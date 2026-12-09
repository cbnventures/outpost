import type { Mock } from 'vitest';

/**
 * Passkeys.
 *
 * @since 1.2.4
 */
export type Tests_Web_Passkeys_StubBrowser_Hostname = string;

export type Tests_Web_Passkeys_StubBrowser_Secure = boolean;

export type Tests_Web_Passkeys_StubBrowser_PublicKeyCredential = (() => undefined) | undefined;

export type Tests_Web_Passkeys_StubBrowser_Returns = void;

/**
 * Passkeys - Create Passkey - Builds The Request And Serializes The New Passkey.
 *
 * @since 1.2.4
 */
export type Tests_Web_Passkeys_CreatePasskey_BuildsTheRequestAndSerializesTheNewPasskey_Credential = Record<string, unknown>;

export type Tests_Web_Passkeys_CreatePasskey_BuildsTheRequestAndSerializesTheNewPasskey_Create = Mock;

export type Tests_Web_Passkeys_CreatePasskey_BuildsTheRequestAndSerializesTheNewPasskey_PublicKey = {
  challenge: ArrayBuffer;
  excludeCredentials: {
    id: ArrayBuffer;
    type: string;
  }[];
  user: {
    id: ArrayBuffer;
  };
};

/**
 * Passkeys - Get Passkey - Builds The Request And Serializes The Chosen Passkey.
 *
 * @since 1.2.4
 */
export type Tests_Web_Passkeys_GetPasskey_BuildsTheRequestAndSerializesTheChosenPasskey_Credential = Record<string, unknown> & {
  response: Record<string, unknown>;
};

export type Tests_Web_Passkeys_GetPasskey_BuildsTheRequestAndSerializesTheChosenPasskey_Get = Mock;

export type Tests_Web_Passkeys_GetPasskey_BuildsTheRequestAndSerializesTheChosenPasskey_PublicKey = {
  allowCredentials: {
    id: ArrayBuffer;
  }[];
};

/**
 * Passkeys - Passkeys Supported - Needs A Secure Named Host With Passkey Support.
 *
 * @since 1.2.4
 */
export type Tests_Web_Passkeys_PasskeysSupported_NeedsASecureNamedHostWithPasskeySupport_Supported = boolean;
