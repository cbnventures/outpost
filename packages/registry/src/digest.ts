import { isIP } from 'node:net';

import { parseImageReference } from './reference.js';
import { tokenResponseSchema } from './schema.js';

import type {
  Digest_FetchRemoteDigest_Authorization,
  Digest_FetchRemoteDigest_Challenge,
  Digest_FetchRemoteDigest_Controller,
  Digest_FetchRemoteDigest_Credentials,
  Digest_FetchRemoteDigest_Digest,
  Digest_FetchRemoteDigest_EffectiveTimeoutMilliseconds,
  Digest_FetchRemoteDigest_FetchFunction,
  Digest_FetchRemoteDigest_ManifestUrl,
  Digest_FetchRemoteDigest_Reference,
  Digest_FetchRemoteDigest_Response,
  Digest_FetchRemoteDigest_Returns,
  Digest_FetchRemoteDigest_Target,
  Digest_FetchRemoteDigest_TimeoutMilliseconds,
  Digest_FetchRemoteDigest_Timer,
  Digest_FetchRemoteDigest_Token,
  Digest_IsLocalOrIpHost_Host,
  Digest_IsLocalOrIpHost_Returns,
  Digest_IsTrustedTokenDestination_Registry,
  Digest_IsTrustedTokenDestination_RegistryHost,
  Digest_IsTrustedTokenDestination_RegistryLabels,
  Digest_IsTrustedTokenDestination_RegistryParent,
  Digest_IsTrustedTokenDestination_Returns,
  Digest_IsTrustedTokenDestination_TokenHost,
  Digest_IsTrustedTokenDestination_TokenLabels,
  Digest_IsTrustedTokenDestination_TokenParent,
  Digest_IsTrustedTokenDestination_TokenUrl,
  Digest_MultiTenantOrPublicSuffixes,
  Digest_NormalizeHostname_Host,
  Digest_NormalizeHostname_Normalized,
  Digest_NormalizeHostname_Returns,
  Digest_ParseChallenge_ClosingIndex,
  Digest_ParseChallenge_Cursor,
  Digest_ParseChallenge_EqualsIndex,
  Digest_ParseChallenge_Header,
  Digest_ParseChallenge_Key,
  Digest_ParseChallenge_Parameters,
  Digest_ParseChallenge_Returns,
  Digest_ParseChallenge_Scheme,
  Digest_RequestBearerToken_Challenge,
  Digest_RequestBearerToken_Credentials,
  Digest_RequestBearerToken_FetchFunction,
  Digest_RequestBearerToken_Headers,
  Digest_RequestBearerToken_ParameterValue,
  Digest_RequestBearerToken_Realm,
  Digest_RequestBearerToken_Registry,
  Digest_RequestBearerToken_RegistryHost,
  Digest_RequestBearerToken_Response,
  Digest_RequestBearerToken_Returns,
  Digest_RequestBearerToken_Signal,
  Digest_RequestBearerToken_Token,
  Digest_RequestBearerToken_TokenHost,
  Digest_RequestBearerToken_TokenUrl,
  Digest_RequestBearerToken_TokenValue,
} from './types/digest.d.ts';

/**
 * Digest - Default Request Timeout Milliseconds.
 *
 * Caps each remote digest lookup so a stalled registry or token service
 * cannot hold the update scheduler lock indefinitely.
 *
 * @since 1.3.6
 */
const DEFAULT_REQUEST_TIMEOUT_MILLISECONDS = 15_000;

/**
 * Digest - Maximum Request Timeout Milliseconds.
 *
 * Upper bound matching the maximum 32-bit signed timer delay in Node.js so
 * oversized timeouts never overflow and fire immediately.
 *
 * @since 1.3.6
 */
const MAXIMUM_REQUEST_TIMEOUT_MILLISECONDS = 2_147_483_647;

/**
 * Digest - Multi Tenant Or Public Suffixes.
 *
 * Two-label domains where sibling subdomains belong to unrelated tenants
 * or organizations, so sharing only that suffix does not establish trust
 * for forwarding saved registry credentials.
 *
 * @since 1.3.6
 */
const multiTenantOrPublicSuffixes: Digest_MultiTenantOrPublicSuffixes = new Set([
  'ac.uk',
  'aliyuncs.com',
  'amazonaws.com',
  'appspot.com',
  'azurecr.cn',
  'azurecr.de',
  'azurecr.io',
  'azurecr.us',
  'azurewebsites.net',
  'cloudfront.net',
  'co.in',
  'co.jp',
  'co.kr',
  'co.nz',
  'co.uk',
  'co.za',
  'com.au',
  'com.br',
  'com.cn',
  'com.hk',
  'com.mx',
  'com.sg',
  'com.tw',
  'digitalocean.com',
  'duckdns.org',
  'edu.au',
  'fly.dev',
  'gcr.io',
  'github.io',
  'gov.uk',
  'myhuaweicloud.com',
  'net.au',
  'nip.io',
  'ocir.io',
  'or.jp',
  'org.au',
  'org.uk',
  'pages.dev',
  'pkg.dev',
  'run.app',
  'sslip.io',
  'ts.net',
  'workers.dev',
]);

/**
 * Digest - Manifest Accept.
 *
 * Media types accepted for manifest lookups. Including the index types
 * makes the registry return the multi-platform digest that Docker records
 * in RepoDigests when an image is pulled by tag.
 *
 * @since 0.0.1
 */
const manifestAccept = [
  'application/vnd.oci.image.index.v1+json',
  'application/vnd.docker.distribution.manifest.list.v2+json',
  'application/vnd.oci.image.manifest.v1+json',
  'application/vnd.docker.distribution.manifest.v2+json',
].join(', ');

/**
 * Digest - Fetch Remote Digest.
 *
 * Asks the registry for the current manifest digest of an image tag with
 * a HEAD request, answering its auth challenge. A registry that has no
 * such image, or won't show it, is reported instead of thrown.
 *
 * @param {Digest_FetchRemoteDigest_Reference}           reference             - Reference.
 * @param {Digest_FetchRemoteDigest_Credentials}         credentials           - Credentials.
 * @param {Digest_FetchRemoteDigest_FetchFunction}       fetchFunction         - Fetch function.
 * @param {Digest_FetchRemoteDigest_TimeoutMilliseconds} [timeoutMilliseconds] - Timeout milliseconds.
 *
 * @returns {Digest_FetchRemoteDigest_Returns}
 *
 * @since 0.0.1
 */
export async function fetchRemoteDigest(reference: Digest_FetchRemoteDigest_Reference, credentials: Digest_FetchRemoteDigest_Credentials, fetchFunction: Digest_FetchRemoteDigest_FetchFunction, timeoutMilliseconds: Digest_FetchRemoteDigest_TimeoutMilliseconds = DEFAULT_REQUEST_TIMEOUT_MILLISECONDS): Digest_FetchRemoteDigest_Returns {
  const target: Digest_FetchRemoteDigest_Target = parseImageReference(reference);
  const manifestUrl: Digest_FetchRemoteDigest_ManifestUrl = `https://${target['registry']}/v2/${target['repository']}/manifests/${target['tag']}`;
  let effectiveTimeoutMilliseconds: Digest_FetchRemoteDigest_EffectiveTimeoutMilliseconds = DEFAULT_REQUEST_TIMEOUT_MILLISECONDS;

  if (Number.isFinite(timeoutMilliseconds) === true && timeoutMilliseconds > 0) {
    effectiveTimeoutMilliseconds = Math.min(timeoutMilliseconds, MAXIMUM_REQUEST_TIMEOUT_MILLISECONDS);
  }
  const controller: Digest_FetchRemoteDigest_Controller = new AbortController();
  const timer: Digest_FetchRemoteDigest_Timer = setTimeout(() => {
    controller.abort(new Error(`Registry request for "${target['registry']}" timed out after ${String(effectiveTimeoutMilliseconds)}ms.`));

    return;
  }, effectiveTimeoutMilliseconds);

  try {
    let response: Digest_FetchRemoteDigest_Response = await fetchFunction(manifestUrl, {
      method: 'HEAD',
      headers: { Accept: manifestAccept },
      redirect: 'error',
      signal: controller.signal,
    });

    if (response['status'] === 401) {
      const challenge: Digest_FetchRemoteDigest_Challenge = parseChallenge(response['headers'].get('WWW-Authenticate') ?? '');
      let authorization: Digest_FetchRemoteDigest_Authorization = undefined;

      if (challenge['scheme'] === 'bearer') {
        const token: Digest_FetchRemoteDigest_Token = await requestBearerToken(target['registry'], challenge, credentials, fetchFunction, controller.signal);

        authorization = (token !== undefined) ? `Bearer ${token}` : undefined;
      } else if (challenge['scheme'] === 'basic' && credentials !== undefined) {
        authorization = `Basic ${Buffer.from(`${credentials['username']}:${credentials['password']}`).toString('base64')}`;
      }

      if (authorization === undefined) {
        return {
          status: 'denied',
          digest: undefined,
        };
      }

      response = await fetchFunction(manifestUrl, {
        method: 'HEAD',
        headers: {
          Accept: manifestAccept,
          Authorization: authorization,
        },
        redirect: 'error',
        signal: controller.signal,
      });
    }

    // Docker Hub answers 401 for a repository that doesn't exist, the same as for a private one.
    if (response['status'] === 401 || response['status'] === 403) {
      return {
        status: 'denied',
        digest: undefined,
      };
    }

    if (response['status'] === 404) {
      return {
        status: 'not-found',
        digest: undefined,
      };
    }

    if (response['ok'] === false) {
      throw new Error(`Registry "${target['registry']}" returned HTTP ${String(response['status'])} for "${target['repository']}:${target['tag']}".`);
    }

    const digest: Digest_FetchRemoteDigest_Digest = response['headers'].get('Docker-Content-Digest');

    return {
      status: 'found',
      digest: (digest !== null && digest !== '') ? digest : undefined,
    };
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Digest - Normalize Hostname.
 *
 * Lowercases a parsed URL hostname, strips IPv6 brackets for node:net isIP(),
 * and strips trailing FQDN dots so host and parent-domain comparisons cannot
 * be bypassed with trailing-dot forms.
 *
 * @param {Digest_NormalizeHostname_Host} host - Host.
 *
 * @returns {Digest_NormalizeHostname_Returns}
 *
 * @since 1.3.6
 */
function normalizeHostname(host: Digest_NormalizeHostname_Host): Digest_NormalizeHostname_Returns {
  let normalized: Digest_NormalizeHostname_Normalized = host.toLowerCase();

  if (normalized.startsWith('[') === true && normalized.endsWith(']') === true) {
    normalized = normalized.slice(1, -1);
  }

  while (normalized.endsWith('.') === true) {
    normalized = normalized.slice(0, -1);
  }

  return normalized;
}

/**
 * Digest - Is Local Or IP Host.
 *
 * Identifies localhost, *.localhost, and IP address literals so they are
 * never treated as sharing a parent domain or targeted by cross-host token
 * challenges.
 *
 * @param {Digest_IsLocalOrIpHost_Host} host - Host.
 *
 * @returns {Digest_IsLocalOrIpHost_Returns}
 *
 * @since 1.3.6
 */
function isLocalOrIpHost(host: Digest_IsLocalOrIpHost_Host): Digest_IsLocalOrIpHost_Returns {
  return (
    host === 'localhost'
    || host.endsWith('.localhost') === true
    || isIP(host) !== 0
  );
}

/**
 * Digest - Is Trusted Token Destination.
 *
 * Allows forwarding saved registry credentials only to the registry's own
 * host or a sibling host under the same non-public parent domain (such as
 * registry-1.docker.io -> auth.docker.io).
 *
 * @param {Digest_IsTrustedTokenDestination_Registry} registry - Registry.
 * @param {Digest_IsTrustedTokenDestination_TokenUrl} tokenUrl - Token url.
 *
 * @returns {Digest_IsTrustedTokenDestination_Returns}
 *
 * @since 1.3.6
 */
function isTrustedTokenDestination(registry: Digest_IsTrustedTokenDestination_Registry, tokenUrl: Digest_IsTrustedTokenDestination_TokenUrl): Digest_IsTrustedTokenDestination_Returns {
  const registryHost: Digest_IsTrustedTokenDestination_RegistryHost = normalizeHostname(new URL(`https://${registry}`).hostname);
  const tokenHost: Digest_IsTrustedTokenDestination_TokenHost = normalizeHostname(tokenUrl.hostname);

  if (tokenHost === '' || registryHost === '') {
    return false;
  }

  if (tokenHost === registryHost) {
    return true;
  }

  // Never treat IP literals or localhost domains as sharing a parent domain with another host.
  if (isLocalOrIpHost(tokenHost) === true || isLocalOrIpHost(registryHost) === true) {
    return false;
  }

  const registryLabels: Digest_IsTrustedTokenDestination_RegistryLabels = registryHost.split('.');
  const tokenLabels: Digest_IsTrustedTokenDestination_TokenLabels = tokenHost.split('.');

  if (registryLabels.length < 2 || tokenLabels.length < 2) {
    return false;
  }

  const registryParent: Digest_IsTrustedTokenDestination_RegistryParent = registryLabels.slice(-2).join('.');
  const tokenParent: Digest_IsTrustedTokenDestination_TokenParent = tokenLabels.slice(-2).join('.');

  if (registryParent !== tokenParent || multiTenantOrPublicSuffixes.has(registryParent) === true) {
    return false;
  }

  return true;
}

/**
 * Digest - Request Bearer Token.
 *
 * Exchanges an auth challenge for a short-lived pull token, using Basic
 * credentials when available and the token destination is trusted. Returns
 * undefined when access is refused.
 *
 * @param {Digest_RequestBearerToken_Registry}      registry      - Registry.
 * @param {Digest_RequestBearerToken_Challenge}     challenge     - Challenge.
 * @param {Digest_RequestBearerToken_Credentials}   credentials   - Credentials.
 * @param {Digest_RequestBearerToken_FetchFunction} fetchFunction - Fetch function.
 * @param {Digest_RequestBearerToken_Signal}        signal        - Signal.
 *
 * @returns {Digest_RequestBearerToken_Returns}
 *
 * @since 0.0.1
 */
async function requestBearerToken(registry: Digest_RequestBearerToken_Registry, challenge: Digest_RequestBearerToken_Challenge, credentials: Digest_RequestBearerToken_Credentials, fetchFunction: Digest_RequestBearerToken_FetchFunction, signal: Digest_RequestBearerToken_Signal): Digest_RequestBearerToken_Returns {
  const realm: Digest_RequestBearerToken_Realm = challenge['parameters'].get('realm');

  if (realm === undefined) {
    throw new Error('Registry auth challenge did not include a token realm.');
  }

  const tokenUrl: Digest_RequestBearerToken_TokenUrl = new URL(realm);

  if (
    tokenUrl.protocol !== 'https:'
    || tokenUrl.username !== ''
    || tokenUrl.password !== ''
  ) {
    throw new Error('Registry token realm must use HTTPS without embedded credentials.');
  }

  if (credentials !== undefined && isTrustedTokenDestination(registry, tokenUrl) === false) {
    throw new Error(`Refusing to send registry credentials for "${registry}" to untrusted token host "${tokenUrl.hostname}".`);
  }

  const registryHost: Digest_RequestBearerToken_RegistryHost = normalizeHostname(new URL(`https://${registry}`).hostname);
  const tokenHost: Digest_RequestBearerToken_TokenHost = normalizeHostname(tokenUrl.hostname);

  if (
    credentials === undefined
    && tokenHost !== registryHost
    && isLocalOrIpHost(tokenHost) === true
  ) {
    throw new Error(`Refusing to request registry token from local or IP token host "${tokenUrl.hostname}".`);
  }

  for (const key of [
    'service',
    'scope',
  ]) {
    const parameterValue: Digest_RequestBearerToken_ParameterValue = challenge['parameters'].get(key);

    if (parameterValue !== undefined) {
      tokenUrl.searchParams.set(key, parameterValue);
    }
  }

  const headers: Digest_RequestBearerToken_Headers = {};

  if (credentials !== undefined) {
    Reflect.set(headers, 'Authorization', `Basic ${Buffer.from(`${credentials['username']}:${credentials['password']}`).toString('base64')}`);
  }

  const response: Digest_RequestBearerToken_Response = await fetchFunction(tokenUrl.toString(), {
    headers,
    redirect: 'error',
    signal,
  });

  if (response['status'] === 401 || response['status'] === 403) {
    return undefined;
  }

  if (response['ok'] === false) {
    throw new Error(`Registry token request failed with HTTP ${String(response['status'])}.`);
  }

  const token: Digest_RequestBearerToken_Token = tokenResponseSchema.parse(await response.json());
  const tokenValue: Digest_RequestBearerToken_TokenValue = token['token'] ?? token['access_token'];

  if (tokenValue === undefined) {
    throw new Error('Registry token response did not include a token.');
  }

  return tokenValue;
}

/**
 * Digest - Parse Challenge.
 *
 * Parses a WWW-Authenticate header into its scheme and key="value"
 * parameters (realm, service, scope).
 *
 * @param {Digest_ParseChallenge_Header} header - Header.
 *
 * @returns {Digest_ParseChallenge_Returns}
 *
 * @since 0.0.1
 */
export function parseChallenge(header: Digest_ParseChallenge_Header): Digest_ParseChallenge_Returns {
  const parameters: Digest_ParseChallenge_Parameters = new Map();
  let cursor: Digest_ParseChallenge_Cursor = header.indexOf(' ') + 1;

  // Walk key="value" pairs by hand; quoted values (like scopes) may contain commas.
  while (cursor > 0 && cursor < header.length) {
    const equalsIndex: Digest_ParseChallenge_EqualsIndex = header.indexOf('="', cursor);

    if (equalsIndex < 0) {
      break;
    }

    const closingIndex: Digest_ParseChallenge_ClosingIndex = header.indexOf('"', equalsIndex + 2);

    if (closingIndex < 0) {
      break;
    }

    const key: Digest_ParseChallenge_Key = header.slice(cursor, equalsIndex).replace(',', '').trim();

    parameters.set(key, header.slice(equalsIndex + 2, closingIndex));

    cursor = closingIndex + 1;
  }

  const scheme: Digest_ParseChallenge_Scheme = header.split(' ')[0] ?? '';

  return {
    scheme: scheme.toLowerCase(),
    parameters,
  };
}
