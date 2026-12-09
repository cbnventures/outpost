import {
  describe,
  expect,
  it,
} from 'vitest';

import {
  encodeRegistryAuth,
  normalizeRegistryHost,
} from '../credentials.js';
import { DOCKER_HUB_REGISTRY } from '../reference.js';

import type {
  Tests_Credentials_EncodeRegistryAuth_EncodesSignInsForDockerHubAndOtherRegistries_Decoded,
  Tests_Credentials_EncodeRegistryAuth_EncodesSignInsForDockerHubAndOtherRegistries_Header,
  Tests_Credentials_NormalizeRegistryHost_FilesEveryDockerHubNameUnderDockerIo_Host,
  Tests_Credentials_NormalizeRegistryHost_KeepsTheHostAndPortOfAnyOtherRegistry_Host,
} from '../types/tests/credentials.test.d.ts';

/**
 * Credentials - Encode Registry Auth.
 *
 * Confirms the pull header carries the saved sign-in, names Docker Hub by
 * its v1 index address, and is left out when there is no sign-in.
 *
 * @since 1.2.4
 */
describe('encodeRegistryAuth', () => {
  it('encodes sign-ins for docker hub and other registries', () => {
    const header: Tests_Credentials_EncodeRegistryAuth_EncodesSignInsForDockerHubAndOtherRegistries_Header = encodeRegistryAuth({
      password: 'fixture-password',
      username: 'robot',
    }, DOCKER_HUB_REGISTRY);

    if (header === undefined) {
      throw new Error('The Docker Hub sign-in was not encoded.');
    }

    const decoded: Tests_Credentials_EncodeRegistryAuth_EncodesSignInsForDockerHubAndOtherRegistries_Decoded = JSON.parse(Buffer.from(header, 'base64url').toString('utf-8'));

    expect(decoded).toStrictEqual({
      username: 'robot',
      password: 'fixture-password',
      serveraddress: 'https://index.docker.io/v1/',
    });

    expect(JSON.parse(Buffer.from(encodeRegistryAuth({
      password: 'fixture-password',
      username: 'robot',
    }, 'ghcr.io') ?? '', 'base64url').toString('utf-8'))).toMatchObject({
      serveraddress: 'ghcr.io',
    });

    expect(encodeRegistryAuth(undefined, 'ghcr.io')).toBeUndefined();

    return;
  });

  return;
});

/**
 * Credentials - Normalize Registry Host.
 *
 * Confirms a typed registry and an image's registry reduce to the same host,
 * so a sign-in saved under one name is found for images that use another.
 *
 * @since 1.0.0
 */
describe('normalizeRegistryHost', () => {
  it('keeps the host and port of any other registry', () => {
    const host: Tests_Credentials_NormalizeRegistryHost_KeepsTheHostAndPortOfAnyOtherRegistry_Host = normalizeRegistryHost('  https://Registry.Example.com:5000/v2/  ');

    expect(host).toBe('registry.example.com:5000');

    expect(normalizeRegistryHost('http://localhost:5000')).toBe('localhost:5000');

    expect(normalizeRegistryHost('GHCR.io/')).toBe('ghcr.io');

    expect(normalizeRegistryHost('ghcr.io')).toBe('ghcr.io');

    return;
  });

  it('files every Docker Hub name under docker.io', () => {
    const host: Tests_Credentials_NormalizeRegistryHost_FilesEveryDockerHubNameUnderDockerIo_Host = normalizeRegistryHost(DOCKER_HUB_REGISTRY);

    expect(host).toBe('docker.io');

    for (const registry of [
      'docker.io',
      'Index.Docker.io',
      'registry-1.docker.io',
      'https://index.docker.io/v1/',
    ]) {
      expect(normalizeRegistryHost(registry)).toBe('docker.io');
    }

    return;
  });

  return;
});
