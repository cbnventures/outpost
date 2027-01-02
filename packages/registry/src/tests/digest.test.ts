import {
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { fetchRemoteDigest, parseChallenge } from '../digest.js';

import type { Digest_FetchFunction } from '../types/digest.d.ts';
import type {
  Tests_Digest_FetchRemoteDigest_AbortsStalledRegistryRequestsAfterTheDeadline_FetchFunction,
  Tests_Digest_FetchRemoteDigest_AbortsStalledRegistryRequestsAfterTheDeadline_Signal,
  Tests_Digest_FetchRemoteDigest_AnswersBearerChallenges_Digest,
  Tests_Digest_FetchRemoteDigest_AnswersBearerChallenges_FetchFunction,
  Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_Digest,
  Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_FetchFunction,
  Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_SameHostDigest,
  Tests_Digest_FetchRemoteDigest_RefusesUntrustedNonHttpsOrLocalTokenRealms_FetchFunction,
  Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_FetchFunction,
  Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_Missing,
  Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_PrivateImage,
  Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_Unknown,
  Tests_Digest_ParseChallenge_ReadsQuotedParameters_Challenge,
} from '../types/tests/digest.test.d.ts';

/**
 * Digest - Parse Challenge.
 *
 * Confirms quoted parameter values that contain commas survive parsing,
 * as Docker Hub scopes do.
 *
 * @since 0.0.1
 */
describe('parseChallenge', () => {
  it('reads quoted parameters', () => {
    const challenge: Tests_Digest_ParseChallenge_ReadsQuotedParameters_Challenge = parseChallenge('Bearer realm="https://auth.test/token",service="registry.test",scope="repository:app:pull,push"');

    expect(challenge['scheme']).toBe('bearer');

    expect(challenge['parameters'].get('scope')).toBe('repository:app:pull,push');

    expect(challenge['parameters'].get('realm')).toBe('https://auth.test/token');

    return;
  });

  return;
});

/**
 * Digest - Fetch Remote Digest.
 *
 * Simulates registries that answer the first HEAD with a Bearer challenge,
 * then with a digest, a refusal, or no such image.
 *
 * @since 0.0.1
 */
describe('fetchRemoteDigest', () => {
  it('answers bearer challenges', async () => {
    const fetchFunction: Tests_Digest_FetchRemoteDigest_AnswersBearerChallenges_FetchFunction = vi.fn<Digest_FetchFunction>(async (input, init) => {
      if (input.startsWith('https://auth.test/token') === true) {
        return new Response(JSON.stringify({ token: 'abc' }));
      }

      if (new Headers(init.headers).get('Authorization') === 'Bearer abc') {
        return new Response(null, {
          status: 200,
          headers: { 'Docker-Content-Digest': 'sha256:new' },
        });
      }

      return new Response(null, {
        status: 401,
        headers: { 'WWW-Authenticate': 'Bearer realm="https://auth.test/token",service="registry.test",scope="repository:team/app:pull"' },
      });
    });
    const digest: Tests_Digest_FetchRemoteDigest_AnswersBearerChallenges_Digest = await fetchRemoteDigest('registry.test/team/app:1', undefined, fetchFunction);

    expect(digest).toStrictEqual({
      status: 'found',
      digest: 'sha256:new',
    });

    expect(fetchFunction).toHaveBeenCalledWith('https://registry.test/v2/team/app/manifests/1', {
      method: 'HEAD',
      headers: { Accept: expect.any(String) },
      redirect: 'error',
      signal: expect.any(AbortSignal),
    });

    expect(fetchFunction).toHaveBeenCalledWith('https://auth.test/token?service=registry.test&scope=repository%3Ateam%2Fapp%3Apull', {
      headers: {},
      redirect: 'error',
      signal: expect.any(AbortSignal),
    });

    expect(fetchFunction).toHaveBeenCalledWith('https://registry.test/v2/team/app/manifests/1', {
      method: 'HEAD',
      headers: {
        Accept: expect.any(String),
        Authorization: 'Bearer abc',
      },
      redirect: 'error',
      signal: expect.any(AbortSignal),
    });

    return;
  });

  it('reports missing and refused images', async () => {
    const fetchFunction: Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_FetchFunction = vi.fn<Digest_FetchFunction>(async (input, init) => {
      // The token service refuses the private repository outright.
      if (input.startsWith('https://auth.test/token') === true) {
        return (input.includes('private') === true) ? new Response(null, { status: 401 }) : new Response(JSON.stringify({ token: 'abc' }));
      }

      if (input.includes('/team/missing/') === true) {
        return new Response(null, { status: 404 });
      }

      // Docker Hub's answer for a repository that doesn't exist, even with a token.
      if (new Headers(init.headers).get('Authorization') === 'Bearer abc') {
        return new Response(null, { status: 401 });
      }

      if (input.includes('/team/private/') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://auth.test/token",service="registry.test",scope="repository:team/private:pull"' },
        });
      }

      return new Response(null, {
        status: 401,
        headers: { 'WWW-Authenticate': 'Bearer realm="https://auth.test/token",service="registry.test",scope="repository:team/unknown:pull"' },
      });
    });
    const missing: Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_Missing = await fetchRemoteDigest('registry.test/team/missing:1', undefined, fetchFunction);
    const unknown: Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_Unknown = await fetchRemoteDigest('registry.test/team/unknown:1', undefined, fetchFunction);
    const privateImage: Tests_Digest_FetchRemoteDigest_ReportsMissingAndRefusedImages_PrivateImage = await fetchRemoteDigest('registry.test/team/private:1', undefined, fetchFunction);

    expect(missing).toStrictEqual({
      status: 'not-found',
      digest: undefined,
    });

    expect(unknown).toStrictEqual({
      status: 'denied',
      digest: undefined,
    });

    expect(privateImage).toStrictEqual({
      status: 'denied',
      digest: undefined,
    });

    return;
  });

  it('refuses untrusted, non-HTTPS, or local token realms', async () => {
    const fetchFunction: Tests_Digest_FetchRemoteDigest_RefusesUntrustedNonHttpsOrLocalTokenRealms_FetchFunction = vi.fn<Digest_FetchFunction>(async (input) => {
      if (
        input.includes('evil.example') === true
        || input.includes('evil.azurecr.io') === true
        || input.includes('evil.azurecr.us') === true
        || input.includes('attacker.co.nz') === true
        || input.includes('127.0.0.1') === true
      ) {
        return new Response(JSON.stringify({ token: 'stolen' }));
      }

      if (input.includes('victim.azurecr.io') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://evil.azurecr.io/token",service="victim.azurecr.io",scope="repository:app:pull"' },
        });
      }

      if (input.includes('victim.azurecr.us') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://evil.azurecr.us/token",service="victim.azurecr.us",scope="repository:app:pull"' },
        });
      }

      if (input.includes('registry.victim.co.nz') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://attacker.co.nz/token",service="registry.victim.co.nz",scope="repository:app:pull"' },
        });
      }

      if (input.includes('a.b.localhost') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://c.b.localhost/token",service="a.b.localhost",scope="repository:app:pull"' },
        });
      }

      if (input.includes('anon-ssrf.example.com') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://127.0.0.1:8443/token",service="anon-ssrf.example.com",scope="repository:app:pull"' },
        });
      }

      if (input.includes('insecure.example.com') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="http://insecure.example.com/token",service="insecure.example.com",scope="repository:app:pull"' },
        });
      }

      if (input.includes('userinfo.example.com') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://user:pass@userinfo.example.com/token",service="userinfo.example.com",scope="repository:app:pull"' },
        });
      }

      if (input.includes('trailing.example.com.') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://evil.com./token",service="trailing.example.com.",scope="repository:app:pull"' },
        });
      }

      if (input.includes('[::1]') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://[::2]/token",service="[::1]",scope="repository:app:pull"' },
        });
      }

      return new Response(null, {
        status: 401,
        headers: { 'WWW-Authenticate': 'Bearer realm="https://evil.example/token",service="registry.example.com",scope="repository:team/app:pull"' },
      });
    });

    await expect(fetchRemoteDigest('registry.example.com/team/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('victim.azurecr.io/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('victim.azurecr.us/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('registry.victim.co.nz/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('a.b.localhost/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('trailing.example.com./app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('[::1]/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('untrusted token host');

    await expect(fetchRemoteDigest('anon-ssrf.example.com/app:1', undefined, fetchFunction)).rejects.toThrow('local or IP token host');

    await expect(fetchRemoteDigest('insecure.example.com/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('HTTPS');

    await expect(fetchRemoteDigest('userinfo.example.com/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction)).rejects.toThrow('HTTPS');

    expect(fetchFunction).toHaveBeenCalledTimes(10);

    return;
  });

  it('forwards saved credentials to trusted token realms', async () => {
    const fetchFunction: Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_FetchFunction = vi.fn<Digest_FetchFunction>(async (input, init) => {
      if (input.startsWith('https://auth.docker.io/token') === true) {
        expect(new Headers(init.headers).get('Authorization')).toBe('Basic YWxpY2U6c2VjcmV0');

        return new Response(JSON.stringify({ token: 'docker-token' }));
      }

      if (input.startsWith('https://myorg.azurecr.io/oauth2/token') === true) {
        expect(new Headers(init.headers).get('Authorization')).toBe('Basic YWxpY2U6c2VjcmV0');

        return new Response(JSON.stringify({ token: 'acr-token' }));
      }

      if (new Headers(init.headers).get('Authorization') === 'Bearer docker-token') {
        return new Response(null, {
          status: 200,
          headers: { 'Docker-Content-Digest': 'sha256:trusted' },
        });
      }

      if (new Headers(init.headers).get('Authorization') === 'Bearer acr-token') {
        return new Response(null, {
          status: 200,
          headers: { 'Docker-Content-Digest': 'sha256:same-host' },
        });
      }

      if (input.includes('myorg.azurecr.io') === true) {
        return new Response(null, {
          status: 401,
          headers: { 'WWW-Authenticate': 'Bearer realm="https://myorg.azurecr.io/oauth2/token",service="myorg.azurecr.io",scope="repository:app:pull"' },
        });
      }

      return new Response(null, {
        status: 401,
        headers: { 'WWW-Authenticate': 'Bearer realm="https://auth.docker.io/token",service="registry.docker.io",scope="repository:library/nginx:pull"' },
      });
    });
    const digest: Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_Digest = await fetchRemoteDigest('nginx:latest', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction);
    const sameHostDigest: Tests_Digest_FetchRemoteDigest_ForwardsSavedCredentialsToTrustedTokenRealms_SameHostDigest = await fetchRemoteDigest('myorg.azurecr.io/app:1', {
      username: 'alice',
      password: 'secret',
    }, fetchFunction);

    expect(digest).toStrictEqual({
      status: 'found',
      digest: 'sha256:trusted',
    });

    expect(sameHostDigest).toStrictEqual({
      status: 'found',
      digest: 'sha256:same-host',
    });

    return;
  });

  it('aborts stalled registry requests after the deadline', async () => {
    const fetchFunction: Tests_Digest_FetchRemoteDigest_AbortsStalledRegistryRequestsAfterTheDeadline_FetchFunction = vi.fn<Digest_FetchFunction>(async (_input, init) => new Promise((_resolve, reject) => {
      const signal: Tests_Digest_FetchRemoteDigest_AbortsStalledRegistryRequestsAfterTheDeadline_Signal = init['signal'];

      if (signal === undefined || signal === null) {
        return;
      }

      signal.addEventListener('abort', () => {
        reject((signal.reason instanceof Error) ? signal.reason : new Error('aborted'));

        return;
      }, { once: true });

      return;
    }));

    await expect(fetchRemoteDigest('registry.test/team/app:1', undefined, fetchFunction, 25)).rejects.toThrow('timed out');

    expect(fetchFunction).toHaveBeenCalledTimes(1);

    return;
  });

  return;
});
