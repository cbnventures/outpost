import { EventEmitter } from 'node:events';
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
} from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {
  afterAll,
  beforeAll,
  describe,
  expect,
  it,
  vi,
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
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_ArchiveFile,
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_EngineModule,
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_FakeRequest,
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_HttpModule,
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_IncomingMessage,
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_TempDirectory,
  Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_TruncatedEngine,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_ArchiveFile,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Chunk,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_CreateWriteStream,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_DiskFullError,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Encoding,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_EngineModule,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FakeRequest,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FsModule,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FullDiskEngine,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_HttpModule,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_IncomingMessage,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_LogFile,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_OutputStream,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_TempDirectory,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_WriteCallback,
  Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_WriteSync,
  Tests_Engine_Engine_ReportsDaemonErrorMessages_Request,
  Tests_Engine_Engine_Server,
  Tests_Engine_Engine_SocketPath,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Address,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveEngine,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveFile,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveServer,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_BytesWritten,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Chunks,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Downloaded,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_OversizedFile,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_TempDirectory,
  Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_UploadedBodies,
  Tests_Engine_Engine_TreatsMissingImagesAsUndefined_Image,
  Tests_Engine_Engine_ValidatesContainerListResponses_Containers,
  Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Address,
  Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Frame,
  Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_LogsEngine,
  Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_LogsServer,
  Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_RequestedPaths,
  Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_TempDirectory,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_ArchiveFile,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_CreateWriteStream,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_EngineModule,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FakeRequest,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FsModule,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_HttpModule,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_IncomingMessage,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OpenedStreams,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OutputStream,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OversizedEngine,
  Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_TempDirectory,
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

  it('streams container archives and enforces the size limit', async () => {
    const tempDirectory: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-archive-'));
    const archiveFile: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveFile = join(tempDirectory, 'config.tar');
    const oversizedFile: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_OversizedFile = join(tempDirectory, 'oversized.tar');
    const uploadedBodies: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_UploadedBodies = [];
    const archiveServer: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveServer = createServer((request, response) => {
      if (request.method === 'GET' && request.url === '/containers/web/archive?path=%2Fconfig') {
        response.writeHead(200, { 'Content-Type': 'application/x-tar' });

        response.end(Buffer.from('tar-payload-12345'));

        return;
      }

      if (request.method === 'GET' && request.url === '/containers/web/archive?path=%2Fbig') {
        response.writeHead(200, { 'Content-Type': 'application/x-tar' });

        response.write(Buffer.alloc(32, 'a'));

        response.end(Buffer.alloc(32, 'b'));

        return;
      }

      if (request.method === 'PUT' && request.url === '/containers/web/archive?path=%2F') {
        const chunks: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Chunks = [];

        request.on('data', (chunk) => {
          chunks.push(Buffer.from(chunk));

          return;
        });

        request.on('end', () => {
          uploadedBodies.push(Buffer.concat(chunks));

          response.writeHead(200);

          response.end();

          return;
        });

        return;
      }

      response.writeHead(404, { 'Content-Type': 'application/json' });

      response.end(JSON.stringify({ message: 'No such path' }));

      return;
    });

    try {
      await new Promise((resolve) => {
        archiveServer.listen(0, '127.0.0.1', () => {
          resolve(undefined);

          return;
        });

        return;
      });

      const address: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Address = archiveServer.address();

      if (address === null || typeof address === 'string') {
        throw new Error('Expected a TCP address');
      }

      const archiveEngine: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_ArchiveEngine = new Runner(`tcp://127.0.0.1:${String(address.port)}`);
      const bytesWritten: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_BytesWritten = await archiveEngine.getContainerArchive('web', '/config', archiveFile, 1024);
      const downloaded: Tests_Engine_Engine_StreamsContainerArchivesAndEnforcesTheSizeLimit_Downloaded = readFileSync(archiveFile);

      expect(bytesWritten).toBe(17);

      expect(downloaded.toString('utf-8')).toBe('tar-payload-12345');

      await expect(archiveEngine.getContainerArchive('web', '/big', oversizedFile, 20)).rejects.toThrow('exceeded');

      expect(existsSync(oversizedFile)).toBe(false);

      await archiveEngine.putContainerArchive('web', '/', archiveFile);

      expect(uploadedBodies).toHaveLength(1);

      expect((uploadedBodies[0] !== undefined) ? uploadedBodies[0].toString('utf-8') : '').toBe('tar-payload-12345');

      await expect(archiveEngine.putContainerArchive('web', '/missing', archiveFile)).rejects.toThrow('Docker Engine API returned HTTP 404: No such path');
    } finally {
      await new Promise((resolve) => {
        archiveServer.close(() => {
          resolve(undefined);

          return;
        });

        return;
      });

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  });

  it('waits for containers to stop and streams their whole logs', async () => {
    const tempDirectory: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-logs-'));
    const requestedPaths: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_RequestedPaths = [];
    const stdoutFrame: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Frame = Buffer.concat([
      Buffer.from([
        1,
        0,
        0,
        0,
        0,
        0,
        0,
        12,
      ]),
      Buffer.from('booting app\n'),
    ]);
    const stderrFrame: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Frame = Buffer.concat([
      Buffer.from([
        2,
        0,
        0,
        0,
        0,
        0,
        0,
        14,
      ]),
      Buffer.from('migration bad\n'),
    ]);
    const logsServer: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_LogsServer = createServer((request, response) => {
      requestedPaths.push(`${request.method ?? ''} ${request.url ?? ''}`);

      if (request.method === 'POST' && request.url === '/containers/helper/wait?condition=removed') {
        response.writeHead(200, { 'Content-Type': 'application/json' });

        response.end(JSON.stringify({
          StatusCode: 3,
          Error: null,
        }));

        return;
      }

      if (request.method === 'GET' && request.url === '/containers/web/logs?stdout=true&stderr=true&timestamps=true&until=1793000000') {
        response.writeHead(200, { 'Content-Type': 'application/vnd.docker.multiplexed-stream' });

        response.write(stdoutFrame.subarray(0, 5));

        response.write(Buffer.concat([
          stdoutFrame.subarray(5),
          stderrFrame.subarray(0, 10),
        ]));

        response.end(stderrFrame.subarray(10));

        return;
      }

      if (request.method === 'GET' && request.url === '/containers/tty/logs?stdout=true&stderr=true&timestamps=true&until=1793000000') {
        response.writeHead(200, { 'Content-Type': 'application/vnd.docker.raw-stream' });

        response.end('plain terminal output\n');

        return;
      }

      if (request.method === 'GET' && request.url === '/containers/noisy/logs?stdout=true&stderr=true&timestamps=true&until=1793000000') {
        response.writeHead(200, { 'Content-Type': 'application/vnd.docker.raw-stream' });

        response.write(Buffer.alloc(32, 'a'));

        response.end(Buffer.alloc(32, 'b'));

        return;
      }

      response.writeHead(501, { 'Content-Type': 'application/json' });

      response.end(JSON.stringify({ message: 'configured logging driver does not support reading' }));

      return;
    });

    try {
      await new Promise((resolve) => {
        logsServer.listen(0, '127.0.0.1', () => {
          resolve(undefined);

          return;
        });

        return;
      });

      const address: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_Address = logsServer.address();

      if (address === null || typeof address === 'string') {
        throw new Error('Expected a TCP address');
      }

      const logsEngine: Tests_Engine_Engine_WaitsForContainersToStopAndStreamsTheirWholeLogs_LogsEngine = new Runner(`tcp://127.0.0.1:${String(address.port)}`);

      expect(await logsEngine.waitContainer('helper', 'removed')).toBe(3);

      expect(await logsEngine.streamContainerLogs('web', join(tempDirectory, 'web.log'), 1024, 1793000000)).toStrictEqual({
        totalBytes: 26,
        omittedBytes: 0,
      });

      expect(readFileSync(join(tempDirectory, 'web.log'), 'utf-8')).toBe([
        'booting app',
        'migration bad',
        '',
      ].join('\n'));

      expect(await logsEngine.streamContainerLogs('tty', join(tempDirectory, 'tty.log'), 1024, 1793000000)).toStrictEqual({
        totalBytes: 22,
        omittedBytes: 0,
      });

      expect(readFileSync(join(tempDirectory, 'tty.log'), 'utf-8')).toBe('plain terminal output\n');

      expect(await logsEngine.streamContainerLogs('noisy', join(tempDirectory, 'noisy.log'), 20, 1793000000)).toStrictEqual({
        totalBytes: 64,
        omittedBytes: 44,
      });

      expect(readFileSync(join(tempDirectory, 'noisy.log'), 'utf-8')).toBe([
        'a'.repeat(10),
        '… 44 bytes omitted …',
        'b'.repeat(10),
      ].join('\n'));

      await expect(logsEngine.streamContainerLogs('journal', join(tempDirectory, 'journal.log'), 1024, 1793000000)).rejects.toThrow('Docker Engine API returned HTTP 501: configured logging driver does not support reading');

      expect(readdirSync(tempDirectory).sort()).toStrictEqual([
        'noisy.log',
        'tty.log',
        'web.log',
      ]);

      expect(requestedPaths[0]).toBe('POST /containers/helper/wait?condition=removed');
    } finally {
      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });

      await new Promise((resolve) => {
        logsServer.close(() => {
          resolve(undefined);

          return;
        });

        return;
      });
    }

    return;
  });

  it('rejects and removes the partial archive when the stream closes before it completes', async () => {
    const tempDirectory: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-archive-'));
    const archiveFile: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_ArchiveFile = join(tempDirectory, 'truncated.tar');

    // A dropped daemon connection that closes the response without an error event.
    const fakeRequest: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_FakeRequest = (_options, callback) => {
      return Object.assign(new EventEmitter(), {
        destroy: () => undefined,
        end: () => {
          const incomingMessage: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_IncomingMessage = Object.assign(new EventEmitter(), {
            statusCode: 200,
            complete: false,
            destroy: () => undefined,
            pause: () => undefined,
            resume: () => undefined,
          });

          callback(incomingMessage);

          setTimeout(() => {
            incomingMessage.emit('data', Buffer.from('partial-tar'));

            incomingMessage.emit('close');

            return;
          }, 20);

          return;
        },
      });
    };

    vi.resetModules();

    vi.doMock('node:http', async (importOriginal) => ({
      ...(await importOriginal<Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_HttpModule>()),
      request: fakeRequest,
    }));

    try {
      const engineModule: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_EngineModule = await import('../engine.js');
      const truncatedEngine: Tests_Engine_Engine_RejectsAndRemovesThePartialArchiveWhenTheStreamClosesBeforeItCompletes_TruncatedEngine = new engineModule['Runner']('tcp://127.0.0.1:2375');

      await expect(truncatedEngine.getContainerArchive('web', '/config', archiveFile, 1024)).rejects.toThrow('Docker closed the connection before the archive for "/config" finished downloading');

      expect(existsSync(archiveFile)).toBe(false);
    } finally {
      vi.doUnmock('node:http');

      vi.resetModules();

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  }, 2000);

  it('waits for the archive file to close before rejecting an oversized first chunk', async () => {
    const tempDirectory: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-archive-'));
    const archiveFile: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_ArchiveFile = join(tempDirectory, 'oversized.tar');
    const openedStreams: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OpenedStreams = [];

    // The oversized chunk arrives in the same tick as the response, while the file is still opening.
    const fakeRequest: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FakeRequest = (_options, callback) => {
      return Object.assign(new EventEmitter(), {
        destroy: () => undefined,
        end: () => {
          const incomingMessage: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_IncomingMessage = Object.assign(new EventEmitter(), {
            statusCode: 200,
            complete: false,
            destroy: () => undefined,
            pause: () => undefined,
            resume: () => undefined,
          });

          callback(incomingMessage);

          incomingMessage.emit('data', Buffer.alloc(64, 'a'));

          return;
        },
      });
    };

    vi.resetModules();

    vi.doMock('node:fs', async (importOriginal) => {
      const fsModule: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FsModule = await importOriginal<Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_FsModule>();

      const trackedCreateWriteStream: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_CreateWriteStream = (path, options) => {
        const outputStream: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OutputStream = fsModule.createWriteStream(path, options);

        openedStreams.push(outputStream);

        return outputStream;
      };

      return {
        ...fsModule,
        createWriteStream: trackedCreateWriteStream,
      };
    });

    vi.doMock('node:http', async (importOriginal) => ({
      ...(await importOriginal<Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_HttpModule>()),
      request: fakeRequest,
    }));

    try {
      const engineModule: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_EngineModule = await import('../engine.js');
      const oversizedEngine: Tests_Engine_Engine_WaitsForTheArchiveFileToCloseBeforeRejectingAnOversizedFirstChunk_OversizedEngine = new engineModule['Runner']('tcp://127.0.0.1:2375');

      await expect(oversizedEngine.getContainerArchive('web', '/big', archiveFile, 20)).rejects.toThrow('exceeded');

      expect(openedStreams).toHaveLength(1);

      expect((openedStreams[0] !== undefined) ? openedStreams[0].closed : false).toBe(true);

      expect(existsSync(archiveFile)).toBe(false);
    } finally {
      vi.doUnmock('node:fs');

      vi.doUnmock('node:http');

      vi.resetModules();

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  }, 2000);

  it('reports a full disk in plain words and removes the partial archive and log', async () => {
    const tempDirectory: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_TempDirectory = mkdtempSync(join(tmpdir(), 'outpost-full-disk-'));
    const archiveFile: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_ArchiveFile = join(tempDirectory, 'volume-0.tar');
    const logFile: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_LogFile = join(tempDirectory, 'container.log');
    const diskFullError: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_DiskFullError = Object.assign(new Error('ENOSPC: no space left on device, write'), { code: 'ENOSPC' });

    // Docker sends one chunk and keeps the connection open, so only the full disk can end the download.
    const fakeRequest: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FakeRequest = (_options, callback) => {
      return Object.assign(new EventEmitter(), {
        destroy: () => undefined,
        end: () => {
          const incomingMessage: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_IncomingMessage = Object.assign(new EventEmitter(), {
            statusCode: 200,
            complete: false,
            destroy: () => undefined,
            pause: () => undefined,
            resume: () => undefined,
          });

          callback(incomingMessage);

          setTimeout(() => {
            incomingMessage.emit('data', Buffer.from('booting app\n'));

            return;
          }, 10);

          return;
        },
      });
    };

    vi.resetModules();

    vi.doMock('node:fs', async (importOriginal) => {
      const fsModule: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FsModule = await importOriginal<Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FsModule>();

      const fullCreateWriteStream: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_CreateWriteStream = (path, options) => {
        const outputStream: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_OutputStream = fsModule.createWriteStream(path, options);

        for (const method of [
          '_write',
          '_writev',
        ]) {
          Reflect.set(outputStream, method, (_chunk: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Chunk, _encoding: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_Encoding, writeCallback: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_WriteCallback) => {
            writeCallback(diskFullError);

            return;
          });
        }

        return outputStream;
      };

      const fullWriteSync: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_WriteSync = () => {
        if (diskFullError['code'] === 'ENOSPC') {
          throw diskFullError;
        }

        return 0;
      };

      return {
        ...fsModule,
        createWriteStream: fullCreateWriteStream,
        writeSync: fullWriteSync,
      };
    });

    vi.doMock('node:http', async (importOriginal) => ({
      ...(await importOriginal<Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_HttpModule>()),
      request: fakeRequest,
    }));

    try {
      const engineModule: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_EngineModule = await import('../engine.js');
      const fullDiskEngine: Tests_Engine_Engine_ReportsAFullDiskInPlainWordsAndRemovesThePartialArchiveAndLog_FullDiskEngine = new engineModule['Runner']('tcp://127.0.0.1:2375');

      await expect(fullDiskEngine.getContainerArchive('web', '/config', archiveFile, 1024)).rejects.toThrow(`The disk ran out of space while writing ${archiveFile}`);

      await expect(fullDiskEngine.streamContainerLogs('web', logFile, 1024, 1793000000)).rejects.toThrow(`The disk ran out of space while writing ${logFile}`);

      expect(readdirSync(tempDirectory)).toStrictEqual([]);
    } finally {
      vi.doUnmock('node:fs');

      vi.doUnmock('node:http');

      vi.resetModules();

      rmSync(tempDirectory, {
        recursive: true,
        force: true,
      });
    }

    return;
  }, 2000);

  return;
});
