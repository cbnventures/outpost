import { rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
} from 'vitest';

import { Runner } from '../engine.js';

import type {
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Address,
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Chunks,
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_CreatedId,
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Requests,
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Route,
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_TcpEngine,
  Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_TcpServer,
  Tests_Engine_Engine_Engine,
  Tests_Engine_Engine_FailsCleanlyWhenATcpDockerHostOnTheDefaultPortIsNotListening_DefaultPortEngine,
  Tests_Engine_Engine_ListsAllContainersWhenRequested_Containers,
  Tests_Engine_Engine_ListsStoppedContainersByLabel_Containers,
  Tests_Engine_Engine_ParsesContainerHealthLogsAndFailingStreak_Health,
  Tests_Engine_Engine_ParsesContainerHealthLogsAndFailingStreak_Inspected,
  Tests_Engine_Engine_ReadsTheExitCodeOfAStoppedContainer_Inspected,
  Tests_Engine_Engine_ReportsDaemonErrorMessages_Request,
  Tests_Engine_Engine_Server,
  Tests_Engine_Engine_SocketPath,
  Tests_Engine_Engine_TreatsMissingImagesAsUndefined_Image,
  Tests_Engine_Engine_ValidatesContainerListResponses_Containers,
} from '../types/tests/engine.test.d.ts';

/**
 * Engine - Socket Path.
 *
 * Temporary unix socket the fake daemon listens on, unique per test
 * process so parallel runs do not collide.
 *
 * @since 0.0.1
 */
const socketPath: Tests_Engine_Engine_SocketPath = join(tmpdir(), `outpost-engine-${String(process.pid)}.sock`);

/**
 * Engine - Server.
 *
 * Fake Docker daemon that answers the handful of endpoints the tests
 * exercise and returns Engine-style errors for everything else.
 *
 * @since 0.0.1
 */
const server: Tests_Engine_Engine_Server = createServer((request, response) => {
  if (request.url === '/containers/json') {
    response.writeHead(200, { 'Content-Type': 'application/json' });

    response.end(JSON.stringify([{
      Id: 'abc',
      Names: ['/web'],
      Image: 'nginx:1',
      ImageID: 'sha256:1',
      Labels: {},
      State: 'running',
    }]));

    return;
  }

  if (request.url === '/containers/json?all=true') {
    response.writeHead(200, { 'Content-Type': 'application/json' });

    response.end(JSON.stringify([{
      Id: 'stopped',
      Names: ['/web-outpost-kept-20261106T040413Z'],
      Image: 'sha256:previous',
      ImageID: 'sha256:previous',
      Labels: {},
      State: 'exited',
    }]));

    return;
  }

  if (request.url === '/images/create?fromImage=broken%3A1') {
    response.writeHead(200, { 'Content-Type': 'application/json' });

    response.end([
      JSON.stringify({ status: 'Pulling' }),
      JSON.stringify({ error: 'manifest unknown' }),
      '',
    ].join('\n'));

    return;
  }

  if (request.url === `/containers/json?all=true&filters=${encodeURIComponent(JSON.stringify({ label: ['io.cbnventures.outpost.self-update-helper'] }))}`) {
    response.writeHead(200, { 'Content-Type': 'application/json' });

    response.end(JSON.stringify([{
      Id: 'helper',
      Names: ['/outpost-outpost-self-update'],
      Image: 'sha256:old',
      ImageID: 'sha256:old',
      Labels: { 'io.cbnventures.outpost.self-update-helper': 'abc' },
      State: 'exited',
    }]));

    return;
  }

  if (request.url === '/containers/helper/json') {
    response.writeHead(200, { 'Content-Type': 'application/json' });

    response.end(JSON.stringify({
      Id: 'helper',
      Name: '/outpost-outpost-self-update',
      Image: 'sha256:old',
      Config: {},
      HostConfig: {},
      NetworkSettings: {},
      State: {
        Running: false,
        Status: 'exited',
        ExitCode: 1,
      },
    }));

    return;
  }

  if (request.url === '/containers/unhealthy/json') {
    response.writeHead(200, { 'Content-Type': 'application/json' });

    response.end(JSON.stringify({
      Id: 'unhealthy',
      Name: '/web',
      Image: 'sha256:new',
      Config: {},
      HostConfig: {},
      NetworkSettings: {},
      State: {
        Running: true,
        Status: 'running',
        Health: {
          Status: 'unhealthy',
          FailingStreak: 3,
          Log: [{
            Start: '2026-10-24T00:00:00Z',
            End: '2026-10-24T00:00:01Z',
            ExitCode: 1,
            Output: 'curl: (7) Failed to connect\n',
          }],
        },
      },
    }));

    return;
  }

  if (request.url === '/containers/missing/json') {
    response.writeHead(404, { 'Content-Type': 'application/json' });

    response.end(JSON.stringify({ message: 'No such container: missing' }));

    return;
  }

  response.writeHead(404, { 'Content-Type': 'application/json' });

  response.end(JSON.stringify({ message: 'not found' }));

  return;
});

/**
 * Engine - Engine.
 *
 * Client under test, pointed at the fake daemon's socket with the
 * same unix:// form a real DOCKER_HOST uses.
 *
 * @since 0.0.1
 */
const engine: Tests_Engine_Engine_Engine = new Runner(`unix://${socketPath}`);

/**
 * Engine - Engine.
 *
 * Runs the client against a fake daemon listening on a temporary unix
 * socket, so no real Docker installation is needed.
 *
 * @since 0.0.1
 */
describe('engine', () => {
  beforeAll(async () => {
    rmSync(socketPath, { force: true });

    await new Promise((resolve) => {
      server.listen(socketPath, () => {
        resolve(undefined);

        return;
      });

      return;
    });

    return;
  });

  afterAll(() => {
    server.close();

    rmSync(socketPath, { force: true });

    return;
  });

  it('validates container list responses', async () => {
    const containers: Tests_Engine_Engine_ValidatesContainerListResponses_Containers = await engine.listContainers();

    expect(containers.map((container) => container['Names'])).toStrictEqual([['/web']]);

    return;
  });

  it('lists all containers when requested', async () => {
    const containers: Tests_Engine_Engine_ListsAllContainersWhenRequested_Containers = await engine.listContainers(true);

    expect(containers.map((container) => container['State'])).toStrictEqual(['exited']);

    return;
  });

  it('lists stopped containers by label', async () => {
    const containers: Tests_Engine_Engine_ListsStoppedContainersByLabel_Containers = await engine.listContainersByLabel('io.cbnventures.outpost.self-update-helper');

    expect(containers.map((container) => container['State'])).toStrictEqual(['exited']);

    return;
  });

  it('reads the exit code of a stopped container', async () => {
    const inspected: Tests_Engine_Engine_ReadsTheExitCodeOfAStoppedContainer_Inspected = await engine.inspectContainer('helper');

    expect(inspected['State']['ExitCode']).toBe(1);

    return;
  });

  it('parses container health logs and failing streak', async () => {
    const inspected: Tests_Engine_Engine_ParsesContainerHealthLogsAndFailingStreak_Inspected = await engine.inspectContainer('unhealthy');
    const health: Tests_Engine_Engine_ParsesContainerHealthLogsAndFailingStreak_Health = inspected['State']['Health'];

    expect(health).toStrictEqual({
      Status: 'unhealthy',
      FailingStreak: 3,
      Log: [{
        Start: '2026-10-24T00:00:00Z',
        End: '2026-10-24T00:00:01Z',
        ExitCode: 1,
        Output: 'curl: (7) Failed to connect\n',
      }],
    });

    return;
  });

  it('treats missing images as undefined', async () => {
    const image: Tests_Engine_Engine_TreatsMissingImagesAsUndefined_Image = await engine.inspectImage('ghost:1');

    expect(image).toBeUndefined();

    return;
  });

  it('reports daemon error messages', async () => {
    const request: Tests_Engine_Engine_ReportsDaemonErrorMessages_Request = engine.inspectContainer('missing');

    await expect(request).rejects.toThrow('No such container: missing');

    await expect(engine.pullImage('broken:1', undefined)).rejects.toThrow('manifest unknown');

    return;
  });

  it('drives container and image endpoints over a tcp docker host', async () => {
    const requests: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Requests = [];
    const tcpServer: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_TcpServer = createServer((request, response) => {
      const chunks: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Chunks = [];

      request.on('data', (chunk) => {
        chunks.push(Buffer.from(chunk));

        return;
      });

      request.on('end', () => {
        const route: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Route = `${request.method ?? ''} ${request.url ?? ''}`;

        requests.push({
          body: Buffer.concat(chunks).toString('utf-8'),
          contentType: request.headers['content-type'],
          registryAuth: request.headers['x-registry-auth'],
          route,
        });

        switch (route) {
          case 'GET /_ping': {
            response.writeHead(200);

            response.end('OK');

            return;
          }

          case 'POST /containers/web/stop?t=10':
          case 'POST /containers/web/rename?name=web-old':
          case 'DELETE /containers/gone?force=true&v=false': {
            response.writeHead((route.startsWith('DELETE') === true) ? 404 : 204);

            response.end();

            return;
          }

          case 'POST /containers/web/start': {
            response.writeHead(304);

            response.end();

            return;
          }

          case 'POST /containers/create?name=web': {
            response.writeHead(201, { 'Content-Type': 'application/json' });

            response.end(JSON.stringify({ Id: 'new-id' }));

            return;
          }

          case 'POST /networks/bridge/connect':
          case 'DELETE /images/sha256%3Aold': {
            response.writeHead(200, { 'Content-Type': 'application/json' });

            response.end('[]');

            return;
          }

          case 'DELETE /images/sha256%3Abusy': {
            response.writeHead(409, { 'Content-Type': 'application/json' });

            response.end(JSON.stringify({ message: 'image is being used' }));

            return;
          }

          case 'POST /images/create?fromImage=nginx%3A1': {
            response.writeHead(200, { 'Content-Type': 'application/json' });

            response.end([
              JSON.stringify({ status: 'Pulling from library/nginx' }),
              '',
              JSON.stringify({ status: 'Download complete' }),
            ].join('\n'));

            return;
          }

          default: {
            response.writeHead(500, { 'Content-Type': 'text/plain' });

            response.end('disk full');

            break;
          }
        }

        return;
      });

      return;
    });

    await new Promise((resolve) => {
      tcpServer.listen(0, '127.0.0.1', () => {
        resolve(undefined);

        return;
      });

      return;
    });

    const address: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_Address = tcpServer.address();

    if (address === null || typeof address === 'string') {
      throw new Error('The fake daemon did not get a port.');
    }

    const tcpEngine: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_TcpEngine = new Runner(`tcp://127.0.0.1:${String(address['port'])}`);

    await tcpEngine.ping();

    await tcpEngine.stopContainer('web', 10);

    await tcpEngine.startContainer('web');

    await tcpEngine.renameContainer('web', 'web-old');

    await tcpEngine.removeContainer('gone');

    const createdId: Tests_Engine_Engine_DrivesContainerAndImageEndpointsOverATcpDockerHost_CreatedId = await tcpEngine.createContainer('web', { Image: 'nginx:1' });

    expect(createdId).toBe('new-id');

    await tcpEngine.connectNetwork('bridge', createdId, { Aliases: ['web'] });

    await tcpEngine.pullImage('nginx:1', 'encoded-auth');

    expect(await tcpEngine.removeImage('sha256:old')).toBe(true);

    expect(await tcpEngine.removeImage('sha256:busy')).toBe(false);

    await expect(tcpEngine.removeImage('sha256:broken')).rejects.toThrow('Docker Engine API returned HTTP 500: disk full');

    expect(requests.map((request) => request['route'])).toStrictEqual([
      'GET /_ping',
      'POST /containers/web/stop?t=10',
      'POST /containers/web/start',
      'POST /containers/web/rename?name=web-old',
      'DELETE /containers/gone?force=true&v=false',
      'POST /containers/create?name=web',
      'POST /networks/bridge/connect',
      'POST /images/create?fromImage=nginx%3A1',
      'DELETE /images/sha256%3Aold',
      'DELETE /images/sha256%3Abusy',
      'DELETE /images/sha256%3Abroken',
    ]);

    expect(requests[5]).toMatchObject({
      body: JSON.stringify({ Image: 'nginx:1' }),
      contentType: 'application/json',
    });

    expect(requests[6]).toMatchObject({
      body: JSON.stringify({
        Container: 'new-id',
        EndpointConfig: { Aliases: ['web'] },
      }),
    });

    expect(requests[7]).toMatchObject({
      registryAuth: 'encoded-auth',
    });

    expect(requests[0]).toMatchObject({
      contentType: undefined,
      registryAuth: undefined,
    });

    await new Promise((resolve) => {
      tcpServer.close(() => {
        resolve(undefined);

        return;
      });

      return;
    });

    return;
  });

  it('fails cleanly when a tcp docker host on the default port is not listening', async () => {
    const defaultPortEngine: Tests_Engine_Engine_FailsCleanlyWhenATcpDockerHostOnTheDefaultPortIsNotListening_DefaultPortEngine = new Runner('tcp://127.0.0.1');

    await expect(defaultPortEngine.ping()).rejects.toThrow();

    return;
  });

  return;
});
