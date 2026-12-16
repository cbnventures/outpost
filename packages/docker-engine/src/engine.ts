import {
  closeSync,
  createReadStream,
  createWriteStream,
  openSync,
  readSync,
  rmSync,
  writeSync,
} from 'node:fs';
import { stat } from 'node:fs/promises';
import { request } from 'node:http';

import {
  containerInspectSchema,
  containerSummariesSchema,
  createContainerResponseSchema,
  errorResponseSchema,
  imageInspectSchema,
  pullProgressSchema,
  waitResponseSchema,
} from './schema.js';

import type {
  Engine_Runner_ConnectNetwork_ContainerId,
  Engine_Runner_ConnectNetwork_EndpointConfig,
  Engine_Runner_ConnectNetwork_Network,
  Engine_Runner_ConnectNetwork_Response,
  Engine_Runner_ConnectNetwork_Returns,
  Engine_Runner_Constructor_DockerHost,
  Engine_Runner_CreateContainer_Body,
  Engine_Runner_CreateContainer_Name,
  Engine_Runner_CreateContainer_Response,
  Engine_Runner_CreateContainer_Returns,
  Engine_Runner_DescribeWriteError_Code,
  Engine_Runner_DescribeWriteError_DestinationPath,
  Engine_Runner_DescribeWriteError_Error,
  Engine_Runner_DescribeWriteError_Returns,
  Engine_Runner_Endpoint,
  Engine_Runner_Expect_AllowedStatusCodes,
  Engine_Runner_Expect_ErrorResponse,
  Engine_Runner_Expect_Message,
  Engine_Runner_Expect_Parsed,
  Engine_Runner_Expect_Response,
  Engine_Runner_Expect_Returns,
  Engine_Runner_GetContainerArchive_Buffer,
  Engine_Runner_GetContainerArchive_BytesWritten,
  Engine_Runner_GetContainerArchive_ClientRequest,
  Engine_Runner_GetContainerArchive_ContainerPath,
  Engine_Runner_GetContainerArchive_DestinationPath,
  Engine_Runner_GetContainerArchive_ErrorChunks,
  Engine_Runner_GetContainerArchive_Fail,
  Engine_Runner_GetContainerArchive_Id,
  Engine_Runner_GetContainerArchive_MaxBytes,
  Engine_Runner_GetContainerArchive_OutputStream,
  Engine_Runner_GetContainerArchive_Rejection,
  Engine_Runner_GetContainerArchive_Returns,
  Engine_Runner_GetContainerArchive_Settled,
  Engine_Runner_InspectContainer_Id,
  Engine_Runner_InspectContainer_Response,
  Engine_Runner_InspectContainer_Returns,
  Engine_Runner_InspectImage_Reference,
  Engine_Runner_InspectImage_Response,
  Engine_Runner_InspectImage_Returns,
  Engine_Runner_ListContainers_All,
  Engine_Runner_ListContainers_Endpoint,
  Engine_Runner_ListContainers_Response,
  Engine_Runner_ListContainers_Returns,
  Engine_Runner_ListContainersByLabel_Filters,
  Engine_Runner_ListContainersByLabel_Label,
  Engine_Runner_ListContainersByLabel_Response,
  Engine_Runner_ListContainersByLabel_Returns,
  Engine_Runner_ParseDockerHost_DockerHost,
  Engine_Runner_ParseDockerHost_Returns,
  Engine_Runner_ParseDockerHost_Url,
  Engine_Runner_Ping_Response,
  Engine_Runner_Ping_Returns,
  Engine_Runner_PullImage_Line,
  Engine_Runner_PullImage_Progress,
  Engine_Runner_PullImage_Reference,
  Engine_Runner_PullImage_RegistryAuth,
  Engine_Runner_PullImage_Response,
  Engine_Runner_PullImage_Returns,
  Engine_Runner_PutContainerArchive_ArchivePath,
  Engine_Runner_PutContainerArchive_Chunks,
  Engine_Runner_PutContainerArchive_ClientRequest,
  Engine_Runner_PutContainerArchive_ContainerPath,
  Engine_Runner_PutContainerArchive_FileStats,
  Engine_Runner_PutContainerArchive_Id,
  Engine_Runner_PutContainerArchive_InputStream,
  Engine_Runner_PutContainerArchive_Returns,
  Engine_Runner_RemoveContainer_Id,
  Engine_Runner_RemoveContainer_Response,
  Engine_Runner_RemoveContainer_Returns,
  Engine_Runner_RemoveImage_Id,
  Engine_Runner_RemoveImage_Response,
  Engine_Runner_RemoveImage_Returns,
  Engine_Runner_RenameContainer_Id,
  Engine_Runner_RenameContainer_Name,
  Engine_Runner_RenameContainer_Response,
  Engine_Runner_RenameContainer_Returns,
  Engine_Runner_Send_Body,
  Engine_Runner_Send_Chunks,
  Engine_Runner_Send_ClientRequest,
  Engine_Runner_Send_Headers,
  Engine_Runner_Send_Method,
  Engine_Runner_Send_Path,
  Engine_Runner_Send_Payload,
  Engine_Runner_Send_Returns,
  Engine_Runner_StartContainer_Id,
  Engine_Runner_StartContainer_Response,
  Engine_Runner_StartContainer_Returns,
  Engine_Runner_StopContainer_Id,
  Engine_Runner_StopContainer_Response,
  Engine_Runner_StopContainer_Returns,
  Engine_Runner_StopContainer_TimeoutSeconds,
  Engine_Runner_StreamContainerLogs_Buffer,
  Engine_Runner_StreamContainerLogs_BytesRead,
  Engine_Runner_StreamContainerLogs_ClientRequest,
  Engine_Runner_StreamContainerLogs_Close,
  Engine_Runner_StreamContainerLogs_Copied,
  Engine_Runner_StreamContainerLogs_CopyBuffer,
  Engine_Runner_StreamContainerLogs_Descriptor,
  Engine_Runner_StreamContainerLogs_DestinationPath,
  Engine_Runner_StreamContainerLogs_ErrorChunks,
  Engine_Runner_StreamContainerLogs_Feed,
  Engine_Runner_StreamContainerLogs_FrameRemaining,
  Engine_Runner_StreamContainerLogs_HeadBytes,
  Engine_Runner_StreamContainerLogs_HeadLimit,
  Engine_Runner_StreamContainerLogs_Id,
  Engine_Runner_StreamContainerLogs_Keep,
  Engine_Runner_StreamContainerLogs_KeptTailBytes,
  Engine_Runner_StreamContainerLogs_MaxBytes,
  Engine_Runner_StreamContainerLogs_Offset,
  Engine_Runner_StreamContainerLogs_OmittedBytes,
  Engine_Runner_StreamContainerLogs_OptionalDescriptor,
  Engine_Runner_StreamContainerLogs_Pending,
  Engine_Runner_StreamContainerLogs_Position,
  Engine_Runner_StreamContainerLogs_ReadLength,
  Engine_Runner_StreamContainerLogs_Returns,
  Engine_Runner_StreamContainerLogs_RingStart,
  Engine_Runner_StreamContainerLogs_StreamMode,
  Engine_Runner_StreamContainerLogs_Succeeded,
  Engine_Runner_StreamContainerLogs_TailBytes,
  Engine_Runner_StreamContainerLogs_TailLimit,
  Engine_Runner_StreamContainerLogs_TailPath,
  Engine_Runner_StreamContainerLogs_Take,
  Engine_Runner_StreamContainerLogs_TotalBytes,
  Engine_Runner_StreamContainerLogs_Until,
  Engine_Runner_WaitContainer_Condition,
  Engine_Runner_WaitContainer_Id,
  Engine_Runner_WaitContainer_Response,
  Engine_Runner_WaitContainer_Returns,
} from './types/engine.d.ts';

/**
 * Engine.
 *
 * Minimal Docker Engine API client. Talks HTTP over the local unix socket
 * (or a plain TCP DOCKER_HOST) and validates every JSON response.
 *
 * @since 0.0.1
 */
export class Runner {
  /**
   * Engine - Endpoint.
   *
   * Connection target derived from DOCKER_HOST: either a unix socket
   * path or a TCP host and port.
   *
   * @private
   *
   * @since 0.0.1
   */
  readonly #endpoint: Engine_Runner_Endpoint;

  /**
   * Engine - Constructor.
   *
   * Parses the DOCKER_HOST value once so every request reuses the
   * same connection target.
   *
   * @param {Engine_Runner_Constructor_DockerHost} dockerHost - Docker host.
   *
   * @since 0.0.1
   */
  public constructor(dockerHost: Engine_Runner_Constructor_DockerHost) {
    this.#endpoint = Runner.parseDockerHost(dockerHost);

    return;
  }

  /**
   * Engine - Ping.
   *
   * Confirms the daemon is reachable and the socket is usable,
   * so startup can fail fast with a clear error.
   *
   * @returns {Engine_Runner_Ping_Returns}
   *
   * @since 0.0.1
   */
  public async ping(): Engine_Runner_Ping_Returns {
    const response: Engine_Runner_Ping_Response = await this.send('GET', '/_ping', undefined, {});

    Runner.expect(response, [200]);

    return;
  }

  /**
   * Engine - List Containers.
   *
   * Lists running containers by default. Cache maintenance can include every
   * stopped container so image metadata remains while Docker references it.
   *
   * @param {Engine_Runner_ListContainers_All} [all] - All.
   *
   * @returns {Engine_Runner_ListContainers_Returns}
   *
   * @since 0.0.1
   */
  public async listContainers(all: Engine_Runner_ListContainers_All = false): Engine_Runner_ListContainers_Returns {
    const endpoint: Engine_Runner_ListContainers_Endpoint = (all === true) ? '/containers/json?all=true' : '/containers/json';
    const response: Engine_Runner_ListContainers_Response = await this.send('GET', endpoint, undefined, {});

    return containerSummariesSchema.parse(Runner.expect(response, [200]));
  }

  /**
   * Engine - List Containers By Label.
   *
   * Lists every container that has a label, running or stopped, such as
   * the self-update helpers Outpost removes once they have exited.
   *
   * @param {Engine_Runner_ListContainersByLabel_Label} label - Label.
   *
   * @returns {Engine_Runner_ListContainersByLabel_Returns}
   *
   * @since 1.0.0
   */
  public async listContainersByLabel(label: Engine_Runner_ListContainersByLabel_Label): Engine_Runner_ListContainersByLabel_Returns {
    const filters: Engine_Runner_ListContainersByLabel_Filters = encodeURIComponent(JSON.stringify({ label: [label] }));
    const response: Engine_Runner_ListContainersByLabel_Response = await this.send('GET', `/containers/json?all=true&filters=${filters}`, undefined, {});

    return containerSummariesSchema.parse(Runner.expect(response, [200]));
  }

  /**
   * Engine - Inspect Container.
   *
   * Returns the full configuration and state of one container,
   * which recreation copies from.
   *
   * @param {Engine_Runner_InspectContainer_Id} id - Id.
   *
   * @returns {Engine_Runner_InspectContainer_Returns}
   *
   * @since 0.0.1
   */
  public async inspectContainer(id: Engine_Runner_InspectContainer_Id): Engine_Runner_InspectContainer_Returns {
    const response: Engine_Runner_InspectContainer_Response = await this.send('GET', `/containers/${encodeURIComponent(id)}/json`, undefined, {});

    return containerInspectSchema.parse(Runner.expect(response, [200]));
  }

  /**
   * Engine - Inspect Image.
   *
   * Returns the identity and default config of a local image, or
   * undefined when the image is not present.
   *
   * @param {Engine_Runner_InspectImage_Reference} reference - Reference.
   *
   * @returns {Engine_Runner_InspectImage_Returns}
   *
   * @since 0.0.1
   */
  public async inspectImage(reference: Engine_Runner_InspectImage_Reference): Engine_Runner_InspectImage_Returns {
    const response: Engine_Runner_InspectImage_Response = await this.send('GET', `/images/${encodeURIComponent(reference)}/json`, undefined, {});

    if (response['statusCode'] === 404) {
      return undefined;
    }

    return imageInspectSchema.parse(Runner.expect(response, [200]));
  }

  /**
   * Engine - Pull Image.
   *
   * Pulls an image and waits for the progress stream to finish. Errors
   * reported inside the stream are raised as exceptions.
   *
   * @param {Engine_Runner_PullImage_Reference}    reference    - Reference.
   * @param {Engine_Runner_PullImage_RegistryAuth} registryAuth - Registry auth.
   *
   * @returns {Engine_Runner_PullImage_Returns}
   *
   * @since 0.0.1
   */
  public async pullImage(reference: Engine_Runner_PullImage_Reference, registryAuth: Engine_Runner_PullImage_RegistryAuth): Engine_Runner_PullImage_Returns {
    const response: Engine_Runner_PullImage_Response = await this.send('POST', `/images/create?fromImage=${encodeURIComponent(reference)}`, undefined, (registryAuth !== undefined) ? { 'X-Registry-Auth': registryAuth } : {});

    Runner.expect(response, [200]);

    for (const line of response['body'].split('\n')) {
      const trimmedLine: Engine_Runner_PullImage_Line = line.trim();

      if (trimmedLine === '') {
        continue;
      }

      const progress: Engine_Runner_PullImage_Progress = pullProgressSchema.safeParse(JSON.parse(trimmedLine));

      if (progress['success'] === true && progress['data']['error'] !== undefined) {
        throw new Error(`Pulling "${reference}" failed: ${progress['data']['error']}`);
      }
    }

    return;
  }

  /**
   * Engine - Stop Container.
   *
   * Stops a container, giving it the timeout to shut down gracefully.
   * Stopping an already stopped container is not an error.
   *
   * @param {Engine_Runner_StopContainer_Id}             id             - Id.
   * @param {Engine_Runner_StopContainer_TimeoutSeconds} timeoutSeconds - Timeout seconds.
   *
   * @returns {Engine_Runner_StopContainer_Returns}
   *
   * @since 0.0.1
   */
  public async stopContainer(id: Engine_Runner_StopContainer_Id, timeoutSeconds: Engine_Runner_StopContainer_TimeoutSeconds): Engine_Runner_StopContainer_Returns {
    const response: Engine_Runner_StopContainer_Response = await this.send('POST', `/containers/${encodeURIComponent(id)}/stop?t=${String(timeoutSeconds)}`, undefined, {});

    Runner.expect(response, [
      204,
      304,
    ]);

    return;
  }

  /**
   * Engine - Start Container.
   *
   * Starts a created or stopped container. Starting a running
   * container is not an error.
   *
   * @param {Engine_Runner_StartContainer_Id} id - Id.
   *
   * @returns {Engine_Runner_StartContainer_Returns}
   *
   * @since 0.0.1
   */
  public async startContainer(id: Engine_Runner_StartContainer_Id): Engine_Runner_StartContainer_Returns {
    const response: Engine_Runner_StartContainer_Response = await this.send('POST', `/containers/${encodeURIComponent(id)}/start`, undefined, {});

    Runner.expect(response, [
      204,
      304,
    ]);

    return;
  }

  /**
   * Engine - Rename Container.
   *
   * Renames a container so its original name can be reused by the
   * replacement while the old one is kept for rollback.
   *
   * @param {Engine_Runner_RenameContainer_Id}   id   - Id.
   * @param {Engine_Runner_RenameContainer_Name} name - Name.
   *
   * @returns {Engine_Runner_RenameContainer_Returns}
   *
   * @since 0.0.1
   */
  public async renameContainer(id: Engine_Runner_RenameContainer_Id, name: Engine_Runner_RenameContainer_Name): Engine_Runner_RenameContainer_Returns {
    const response: Engine_Runner_RenameContainer_Response = await this.send('POST', `/containers/${encodeURIComponent(id)}/rename?name=${encodeURIComponent(name)}`, undefined, {});

    Runner.expect(response, [204]);

    return;
  }

  /**
   * Engine - Remove Container.
   *
   * Force-removes a container. Named and anonymous volumes are kept
   * because the replacement container reuses them.
   *
   * @param {Engine_Runner_RemoveContainer_Id} id - Id.
   *
   * @returns {Engine_Runner_RemoveContainer_Returns}
   *
   * @since 0.0.1
   */
  public async removeContainer(id: Engine_Runner_RemoveContainer_Id): Engine_Runner_RemoveContainer_Returns {
    const response: Engine_Runner_RemoveContainer_Response = await this.send('DELETE', `/containers/${encodeURIComponent(id)}?force=true&v=false`, undefined, {});

    Runner.expect(response, [
      204,
      404,
    ]);

    return;
  }

  /**
   * Engine - Create Container.
   *
   * Creates a container with the given name and creation body and
   * returns its ID.
   *
   * @param {Engine_Runner_CreateContainer_Name} name - Name.
   * @param {Engine_Runner_CreateContainer_Body} body - Body.
   *
   * @returns {Engine_Runner_CreateContainer_Returns}
   *
   * @since 0.0.1
   */
  public async createContainer(name: Engine_Runner_CreateContainer_Name, body: Engine_Runner_CreateContainer_Body): Engine_Runner_CreateContainer_Returns {
    const response: Engine_Runner_CreateContainer_Response = await this.send('POST', `/containers/create?name=${encodeURIComponent(name)}`, body, {});

    return createContainerResponseSchema.parse(Runner.expect(response, [201]))['Id'];
  }

  /**
   * Engine - Connect Network.
   *
   * Attaches a container to an additional network. Containers can only
   * be created with one network, so the rest are connected afterwards.
   *
   * @param {Engine_Runner_ConnectNetwork_Network}        network        - Network.
   * @param {Engine_Runner_ConnectNetwork_ContainerId}    containerId    - Container id.
   * @param {Engine_Runner_ConnectNetwork_EndpointConfig} endpointConfig - Endpoint config.
   *
   * @returns {Engine_Runner_ConnectNetwork_Returns}
   *
   * @since 0.0.1
   */
  public async connectNetwork(network: Engine_Runner_ConnectNetwork_Network, containerId: Engine_Runner_ConnectNetwork_ContainerId, endpointConfig: Engine_Runner_ConnectNetwork_EndpointConfig): Engine_Runner_ConnectNetwork_Returns {
    const response: Engine_Runner_ConnectNetwork_Response = await this.send('POST', `/networks/${encodeURIComponent(network)}/connect`, {
      Container: containerId,
      EndpointConfig: endpointConfig,
    }, {});

    Runner.expect(response, [200]);

    return;
  }

  /**
   * Engine - Remove Image.
   *
   * Removes an image by ID. Returns false when the image is still in use
   * or already gone instead of failing.
   *
   * @param {Engine_Runner_RemoveImage_Id} id - Id.
   *
   * @returns {Engine_Runner_RemoveImage_Returns}
   *
   * @since 0.0.1
   */
  public async removeImage(id: Engine_Runner_RemoveImage_Id): Engine_Runner_RemoveImage_Returns {
    const response: Engine_Runner_RemoveImage_Response = await this.send('DELETE', `/images/${encodeURIComponent(id)}`, undefined, {});

    if (response['statusCode'] === 200) {
      return true;
    }

    Runner.expect(response, [
      404,
      409,
    ]);

    return false;
  }

  /**
   * Engine - Get Container Archive.
   *
   * Streams a tar archive of a container path to a local file while enforcing
   * a hard byte limit. Aborts the transfer and removes partial output on overflow.
   *
   * @param {Engine_Runner_GetContainerArchive_Id}              id              - Id.
   * @param {Engine_Runner_GetContainerArchive_ContainerPath}   containerPath   - Container path.
   * @param {Engine_Runner_GetContainerArchive_DestinationPath} destinationPath - Destination path.
   * @param {Engine_Runner_GetContainerArchive_MaxBytes}        maxBytes        - Max bytes.
   *
   * @returns {Engine_Runner_GetContainerArchive_Returns}
   *
   * @since 1.3.0
   */
  public async getContainerArchive(id: Engine_Runner_GetContainerArchive_Id, containerPath: Engine_Runner_GetContainerArchive_ContainerPath, destinationPath: Engine_Runner_GetContainerArchive_DestinationPath, maxBytes: Engine_Runner_GetContainerArchive_MaxBytes): Engine_Runner_GetContainerArchive_Returns {
    return new Promise((resolve, reject) => {
      let settled: Engine_Runner_GetContainerArchive_Settled = false;
      let bytesWritten: Engine_Runner_GetContainerArchive_BytesWritten = 0;
      let outputStream: Engine_Runner_GetContainerArchive_OutputStream = undefined;
      let clientRequest: Engine_Runner_GetContainerArchive_ClientRequest = undefined;

      /**
       * Engine - Get Container Archive - Fail.
       *
       * Rejects the download once, tears down active streams, and deletes any
       * partial archive file written before the failure.
       *
       * @param {unknown} error - Error.
       *
       * @returns {void}
       *
       * @since 1.3.0
       */
      const fail: Engine_Runner_GetContainerArchive_Fail = (error) => {
        if (settled === true) {
          return;
        }

        settled = true;

        const rejection: Engine_Runner_GetContainerArchive_Rejection = Runner.describeWriteError(error, destinationPath);

        if (clientRequest !== undefined) {
          clientRequest.destroy();
        }

        // The file opens asynchronously, so delete it only after the stream closes or a late open recreates it.
        if (outputStream !== undefined && outputStream.closed === false) {
          outputStream.once('close', () => {
            rmSync(destinationPath, { force: true });

            reject(rejection);

            return;
          });

          outputStream.destroy();

          return;
        }

        rmSync(destinationPath, { force: true });

        reject(rejection);

        return;
      };

      clientRequest = request({
        ...((this.#endpoint['socketPath'] !== undefined) ? { socketPath: this.#endpoint['socketPath'] } : {
          host: this.#endpoint['host'],
          port: this.#endpoint['port'],
        }),
        method: 'GET',
        path: `/containers/${encodeURIComponent(id)}/archive?path=${encodeURIComponent(containerPath)}`,
      }, (incomingMessage) => {
        if ((incomingMessage.statusCode ?? 0) !== 200) {
          const errorChunks: Engine_Runner_GetContainerArchive_ErrorChunks = [];

          incomingMessage.on('data', (chunk) => {
            errorChunks.push(Buffer.from(chunk));

            return;
          });

          incomingMessage.on('end', () => {
            try {
              Runner.expect({
                statusCode: incomingMessage.statusCode ?? 0,
                body: Buffer.concat(errorChunks).toString('utf-8'),
              }, [200]);
            } catch (error) {
              fail(error);
            }

            return;
          });

          incomingMessage.on('error', fail);

          return;
        }

        outputStream = createWriteStream(destinationPath, { mode: parseInt('600', 8) });

        outputStream.on('error', fail);

        outputStream.on('finish', () => {
          if (settled === false) {
            settled = true;

            resolve(bytesWritten);
          }

          return;
        });

        incomingMessage.on('data', (chunk) => {
          if (settled === true || outputStream === undefined) {
            return;
          }

          const buffer: Engine_Runner_GetContainerArchive_Buffer = Buffer.from(chunk);

          bytesWritten += buffer.length;

          if (bytesWritten > maxBytes) {
            incomingMessage.destroy();

            fail(new Error(`Volume archive for "${containerPath}" exceeded the maximum backup size limit`));

            return;
          }

          if (outputStream.write(buffer) === false) {
            incomingMessage.pause();

            outputStream.once('drain', () => {
              incomingMessage.resume();

              return;
            });
          }

          return;
        });

        incomingMessage.on('end', () => {
          if (settled === false && outputStream !== undefined) {
            outputStream.end();
          }

          return;
        });

        incomingMessage.on('error', fail);

        incomingMessage.on('close', () => {
          if (settled === false && incomingMessage.complete === false) {
            fail(new Error(`Docker closed the connection before the archive for "${containerPath}" finished downloading`));
          }

          return;
        });

        return;
      });

      clientRequest.on('error', fail);

      clientRequest.end();

      return;
    });
  }

  /**
   * Engine - Put Container Archive.
   *
   * Uploads a local tar archive and extracts it into the target directory of a
   * container via the Docker Engine archive endpoint.
   *
   * @param {Engine_Runner_PutContainerArchive_Id}            id            - Id.
   * @param {Engine_Runner_PutContainerArchive_ContainerPath} containerPath - Container path.
   * @param {Engine_Runner_PutContainerArchive_ArchivePath}   archivePath   - Archive path.
   *
   * @returns {Engine_Runner_PutContainerArchive_Returns}
   *
   * @since 1.3.0
   */
  public async putContainerArchive(id: Engine_Runner_PutContainerArchive_Id, containerPath: Engine_Runner_PutContainerArchive_ContainerPath, archivePath: Engine_Runner_PutContainerArchive_ArchivePath): Engine_Runner_PutContainerArchive_Returns {
    const fileStats: Engine_Runner_PutContainerArchive_FileStats = await stat(archivePath);

    return new Promise((resolve, reject) => {
      const clientRequest: Engine_Runner_PutContainerArchive_ClientRequest = request({
        ...((this.#endpoint['socketPath'] !== undefined) ? { socketPath: this.#endpoint['socketPath'] } : {
          host: this.#endpoint['host'],
          port: this.#endpoint['port'],
        }),
        method: 'PUT',
        path: `/containers/${encodeURIComponent(id)}/archive?path=${encodeURIComponent(containerPath)}`,
        headers: {
          'Content-Type': 'application/x-tar',
          'Content-Length': String(fileStats.size),
        },
      }, (incomingMessage) => {
        const chunks: Engine_Runner_PutContainerArchive_Chunks = [];

        incomingMessage.on('data', (chunk) => {
          chunks.push(Buffer.from(chunk));

          return;
        });

        incomingMessage.on('end', () => {
          try {
            Runner.expect({
              statusCode: incomingMessage.statusCode ?? 0,
              body: Buffer.concat(chunks).toString('utf-8'),
            }, [200]);

            resolve();
          } catch (error) {
            reject((error instanceof Error) ? error : new Error(String(error)));
          }

          return;
        });

        incomingMessage.on('error', reject);

        return;
      });
      const inputStream: Engine_Runner_PutContainerArchive_InputStream = createReadStream(archivePath);

      inputStream.on('error', (error) => {
        clientRequest.destroy();

        reject(error);

        return;
      });

      clientRequest.on('error', (error) => {
        inputStream.destroy();

        reject(error);

        return;
      });

      inputStream.pipe(clientRequest);

      return;
    });
  }

  /**
   * Engine - Wait Container.
   *
   * Waits for a container to stop, or with "removed" to stop and be removed,
   * and returns its exit code. "not-running" answers at once for a stopped
   * container, so call it after the start; start other waits before it.
   *
   * @param {Engine_Runner_WaitContainer_Id}        id        - Id.
   * @param {Engine_Runner_WaitContainer_Condition} condition - Condition.
   *
   * @returns {Engine_Runner_WaitContainer_Returns}
   *
   * @since 1.3.0
   */
  public async waitContainer(id: Engine_Runner_WaitContainer_Id, condition: Engine_Runner_WaitContainer_Condition): Engine_Runner_WaitContainer_Returns {
    const response: Engine_Runner_WaitContainer_Response = await this.send('POST', `/containers/${encodeURIComponent(id)}/wait?condition=${condition}`, undefined, {});

    return waitResponseSchema.parse(Runner.expect(response, [200]))['StatusCode'];
  }

  /**
   * Engine - Stream Container Logs.
   *
   * Streams everything a container wrote to stdout and stderr, with Docker's
   * timestamps, up to a time, into a new file. Past the byte limit it keeps the
   * first and last halves and marks how many bytes were left out between them.
   *
   * @param {Engine_Runner_StreamContainerLogs_Id}              id              - Id.
   * @param {Engine_Runner_StreamContainerLogs_DestinationPath} destinationPath - Destination path.
   * @param {Engine_Runner_StreamContainerLogs_MaxBytes}        maxBytes        - Max bytes.
   * @param {Engine_Runner_StreamContainerLogs_Until}           until           - Until.
   *
   * @returns {Engine_Runner_StreamContainerLogs_Returns}
   *
   * @since 1.3.0
   */
  public async streamContainerLogs(id: Engine_Runner_StreamContainerLogs_Id, destinationPath: Engine_Runner_StreamContainerLogs_DestinationPath, maxBytes: Engine_Runner_StreamContainerLogs_MaxBytes, until: Engine_Runner_StreamContainerLogs_Until): Engine_Runner_StreamContainerLogs_Returns {
    const headLimit: Engine_Runner_StreamContainerLogs_HeadLimit = Math.max(Math.floor(maxBytes / 2), 0);
    const tailLimit: Engine_Runner_StreamContainerLogs_TailLimit = Math.max(maxBytes - headLimit, 0);
    const tailPath: Engine_Runner_StreamContainerLogs_TailPath = `${destinationPath}.tail`;
    const outputDescriptor: Engine_Runner_StreamContainerLogs_Descriptor = openSync(destinationPath, 'wx', parseInt('600', 8));
    let tailDescriptor: Engine_Runner_StreamContainerLogs_OptionalDescriptor = undefined;
    let totalBytes: Engine_Runner_StreamContainerLogs_TotalBytes = 0;
    let headBytes: Engine_Runner_StreamContainerLogs_HeadBytes = 0;
    let tailBytes: Engine_Runner_StreamContainerLogs_TailBytes = 0;
    let streamMode: Engine_Runner_StreamContainerLogs_StreamMode = 'unknown';
    let pending: Engine_Runner_StreamContainerLogs_Pending = Buffer.alloc(0);
    let frameRemaining: Engine_Runner_StreamContainerLogs_FrameRemaining = 0;

    /**
     * Engine - Stream Container Logs - Keep.
     *
     * Writes log bytes to the head of the file until it is full, and the rest
     * into a ring file that holds only the newest bytes.
     *
     * @param {Buffer} data - Data.
     *
     * @returns {void}
     *
     * @since 1.3.0
     */
    const keep: Engine_Runner_StreamContainerLogs_Keep = (data) => {
      let offset: Engine_Runner_StreamContainerLogs_Offset = 0;

      totalBytes += data.length;

      if (headBytes < headLimit) {
        const headTake: Engine_Runner_StreamContainerLogs_Take = Math.min(headLimit - headBytes, data.length);

        writeSync(outputDescriptor, data, 0, headTake);

        headBytes += headTake;
        offset = headTake;
      }

      while (offset < data.length && tailLimit > 0) {
        const position: Engine_Runner_StreamContainerLogs_Position = tailBytes % tailLimit;
        const tailTake: Engine_Runner_StreamContainerLogs_Take = Math.min(tailLimit - position, data.length - offset);

        tailDescriptor = tailDescriptor ?? openSync(tailPath, 'w+', parseInt('600', 8));

        writeSync(tailDescriptor, data, offset, tailTake, position);

        tailBytes += tailTake;
        offset += tailTake;
      }

      if (tailLimit === 0) {
        tailBytes += data.length - offset;
      }

      return;
    };

    /**
     * Engine - Stream Container Logs - Feed.
     *
     * Strips the 8-byte frame headers Docker puts around the output of a
     * container without a terminal. Output with a terminal has no frames.
     *
     * @param {Buffer} chunk - Chunk.
     *
     * @returns {void}
     *
     * @since 1.3.0
     */
    const feed: Engine_Runner_StreamContainerLogs_Feed = (chunk) => {
      const buffer: Engine_Runner_StreamContainerLogs_Buffer = (pending.length > 0) ? Buffer.concat([
        pending,
        chunk,
      ]) : chunk;
      let offset: Engine_Runner_StreamContainerLogs_Offset = 0;

      pending = Buffer.alloc(0);

      if (streamMode === 'unknown') {
        if (buffer.length < 8) {
          pending = buffer;

          return;
        }

        streamMode = (
          (buffer[0] ?? 255) <= 2
          && buffer[1] === 0
          && buffer[2] === 0
          && buffer[3] === 0
        ) ? 'multiplexed' : 'raw';
      }

      if (streamMode === 'raw') {
        keep(buffer);

        return;
      }

      while (offset < buffer.length) {
        if (frameRemaining === 0) {
          if (buffer.length - offset < 8) {
            pending = buffer.subarray(offset);

            return;
          }

          frameRemaining = buffer.readUInt32BE(offset + 4);
          offset += 8;

          continue;
        }

        const frameTake: Engine_Runner_StreamContainerLogs_Take = Math.min(frameRemaining, buffer.length - offset);

        keep(buffer.subarray(offset, offset + frameTake));

        frameRemaining -= frameTake;
        offset += frameTake;
      }

      return;
    };

    /**
     * Engine - Stream Container Logs - Close.
     *
     * Closes both files and deletes the ring file. With remove set, also
     * deletes the log file, so a failed read leaves nothing behind.
     *
     * @param {boolean} remove - Remove.
     *
     * @returns {void}
     *
     * @since 1.3.0
     */
    const close: Engine_Runner_StreamContainerLogs_Close = (remove) => {
      closeSync(outputDescriptor);

      if (tailDescriptor !== undefined) {
        closeSync(tailDescriptor);
      }

      rmSync(tailPath, { force: true });

      if (remove === true) {
        rmSync(destinationPath, { force: true });
      }

      return;
    };

    try {
      await new Promise<void>((resolve, reject) => {
        const clientRequest: Engine_Runner_StreamContainerLogs_ClientRequest = request({
          ...((this.#endpoint['socketPath'] !== undefined) ? { socketPath: this.#endpoint['socketPath'] } : {
            host: this.#endpoint['host'],
            port: this.#endpoint['port'],
          }),
          method: 'GET',
          path: `/containers/${encodeURIComponent(id)}/logs?stdout=true&stderr=true&timestamps=true&until=${String(until)}`,
        }, (incomingMessage) => {
          const errorChunks: Engine_Runner_StreamContainerLogs_ErrorChunks = [];
          const succeeded: Engine_Runner_StreamContainerLogs_Succeeded = (incomingMessage.statusCode ?? 0) === 200;

          incomingMessage.on('data', (chunk) => {
            if (succeeded === false) {
              errorChunks.push(Buffer.from(chunk));

              return;
            }

            try {
              feed(Buffer.from(chunk));
            } catch (error) {
              incomingMessage.destroy();

              reject((error instanceof Error) ? error : new Error(String(error)));
            }

            return;
          });

          incomingMessage.on('end', () => {
            if (succeeded === true) {
              resolve();

              return;
            }

            try {
              Runner.expect({
                statusCode: incomingMessage.statusCode ?? 0,
                body: Buffer.concat(errorChunks).toString('utf-8'),
              }, [200]);
            } catch (error) {
              reject((error instanceof Error) ? error : new Error(String(error)));
            }

            return;
          });

          incomingMessage.on('error', reject);

          return;
        });

        clientRequest.on('error', reject);

        clientRequest.end();

        return;
      });

      if (streamMode === 'unknown' && pending.length > 0) {
        keep(pending);
      }

      const omittedBytes: Engine_Runner_StreamContainerLogs_OmittedBytes = Math.max(tailBytes - tailLimit, 0);
      const keptTailBytes: Engine_Runner_StreamContainerLogs_KeptTailBytes = Math.min(tailBytes, tailLimit);
      const ringStart: Engine_Runner_StreamContainerLogs_RingStart = (omittedBytes > 0 && tailLimit > 0) ? tailBytes % tailLimit : 0;
      const copyBuffer: Engine_Runner_StreamContainerLogs_CopyBuffer = Buffer.alloc(65536);
      let copied: Engine_Runner_StreamContainerLogs_Copied = 0;

      if (omittedBytes > 0) {
        writeSync(outputDescriptor, `\n… ${String(omittedBytes)} bytes omitted …\n`);
      }

      while (copied < keptTailBytes && tailDescriptor !== undefined) {
        const readLength: Engine_Runner_StreamContainerLogs_ReadLength = Math.min(copyBuffer.length, keptTailBytes - copied);
        const bytesRead: Engine_Runner_StreamContainerLogs_BytesRead = readSync(tailDescriptor, copyBuffer, 0, readLength, (ringStart + copied) % tailLimit);
        const wrapLength: Engine_Runner_StreamContainerLogs_ReadLength = Math.min(bytesRead, tailLimit - ((ringStart + copied) % tailLimit));

        if (wrapLength === 0) {
          break;
        }

        writeSync(outputDescriptor, copyBuffer, 0, wrapLength);

        copied += wrapLength;
      }

      close(false);

      return {
        totalBytes,
        omittedBytes,
      };
    } catch (error) {
      close(true);

      throw Runner.describeWriteError(error, destinationPath);
    }
  }

  /**
   * Engine - Send.
   *
   * Sends one HTTP request to the daemon and buffers the response
   * body so callers can validate it in one place.
   *
   * @param {Engine_Runner_Send_Method}  method  - Method.
   * @param {Engine_Runner_Send_Path}    path    - Path.
   * @param {Engine_Runner_Send_Body}    body    - Body.
   * @param {Engine_Runner_Send_Headers} headers - Headers.
   *
   * @private
   *
   * @returns {Engine_Runner_Send_Returns}
   *
   * @since 0.0.1
   */
  private async send(method: Engine_Runner_Send_Method, path: Engine_Runner_Send_Path, body: Engine_Runner_Send_Body, headers: Engine_Runner_Send_Headers): Engine_Runner_Send_Returns {
    const payload: Engine_Runner_Send_Payload = (body !== undefined) ? JSON.stringify(body) : undefined;

    return new Promise((resolve, reject) => {
      const clientRequest: Engine_Runner_Send_ClientRequest = request({
        ...((this.#endpoint['socketPath'] !== undefined) ? { socketPath: this.#endpoint['socketPath'] } : {
          host: this.#endpoint['host'],
          port: this.#endpoint['port'],
        }),
        method,
        path,
        headers: {
          ...headers,
          ...((payload !== undefined) ? {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(payload),
          } : {}),
        },
      }, (incomingMessage) => {
        const chunks: Engine_Runner_Send_Chunks = [];

        incomingMessage.on('data', (chunk) => {
          chunks.push(Buffer.from(chunk));

          return;
        });

        incomingMessage.on('end', () => {
          resolve({
            statusCode: incomingMessage.statusCode ?? 0,
            body: Buffer.concat(chunks).toString('utf-8'),
          });

          return;
        });

        incomingMessage.on('error', reject);

        return;
      });

      clientRequest.on('error', reject);

      if (payload !== undefined) {
        clientRequest.write(payload);
      }

      clientRequest.end();

      return;
    });
  }

  /**
   * Engine - Describe Write Error.
   *
   * Turns a full-disk error into plain words that name the file, and
   * passes every other error through unchanged.
   *
   * @param {Engine_Runner_DescribeWriteError_Error}           error           - Error.
   * @param {Engine_Runner_DescribeWriteError_DestinationPath} destinationPath - Destination path.
   *
   * @private
   *
   * @returns {Engine_Runner_DescribeWriteError_Returns}
   *
   * @since 1.3.0
   */
  private static describeWriteError(error: Engine_Runner_DescribeWriteError_Error, destinationPath: Engine_Runner_DescribeWriteError_DestinationPath): Engine_Runner_DescribeWriteError_Returns {
    const code: Engine_Runner_DescribeWriteError_Code = (error instanceof Error) ? Reflect.get(error, 'code') : undefined;

    if (code === 'ENOSPC') {
      return new Error(`The disk ran out of space while writing ${destinationPath}`);
    }

    return (error instanceof Error) ? error : new Error(String(error));
  }

  /**
   * Engine - Expect.
   *
   * Throws with the daemon's error message unless the status code is
   * allowed, and returns the parsed JSON body (or undefined when empty).
   *
   * @param {Engine_Runner_Expect_Response}           response           - Response.
   * @param {Engine_Runner_Expect_AllowedStatusCodes} allowedStatusCodes - Allowed status codes.
   *
   * @private
   *
   * @returns {Engine_Runner_Expect_Returns}
   *
   * @since 0.0.1
   */
  private static expect(response: Engine_Runner_Expect_Response, allowedStatusCodes: Engine_Runner_Expect_AllowedStatusCodes): Engine_Runner_Expect_Returns {
    let parsed: Engine_Runner_Expect_Parsed = undefined;

    if (response['body'].trim() !== '') {
      try {
        parsed = JSON.parse(response['body']);
      } catch {
        parsed = response['body'];
      }
    }

    if (allowedStatusCodes.includes(response['statusCode']) === false) {
      const errorResponse: Engine_Runner_Expect_ErrorResponse = errorResponseSchema.safeParse(parsed);
      const message: Engine_Runner_Expect_Message = (errorResponse['success'] === true) ? errorResponse['data']['message'] : response['body'].trim();

      throw new Error(`Docker Engine API returned HTTP ${String(response['statusCode'])}: ${message}`);
    }

    return parsed;
  }

  /**
   * Engine - Parse Docker Host.
   *
   * Turns a DOCKER_HOST value ("unix:///var/run/docker.sock",
   * "tcp://127.0.0.1:2375", or a bare socket path) into an endpoint.
   *
   * @param {Engine_Runner_ParseDockerHost_DockerHost} dockerHost - Docker host.
   *
   * @private
   *
   * @returns {Engine_Runner_ParseDockerHost_Returns}
   *
   * @since 0.0.1
   */
  private static parseDockerHost(dockerHost: Engine_Runner_ParseDockerHost_DockerHost): Engine_Runner_ParseDockerHost_Returns {
    if (dockerHost.startsWith('tcp://') === true) {
      const url: Engine_Runner_ParseDockerHost_Url = new URL(dockerHost.replace('tcp://', 'http://'));

      return {
        socketPath: undefined,
        host: url.hostname,
        port: (url.port !== '') ? Number(url.port) : 2375,
      };
    }

    return {
      socketPath: dockerHost.replace('unix://', ''),
      host: undefined,
      port: undefined,
    };
  }
}
