import {
  BACKUP_VOLUMES_LABEL,
  chosenBackupPaths,
  describeBackupVolumeMounts,
  ENABLE_LABEL,
  isDatabaseImage,
  normalizeMountPath,
  parseBackupVolumesLabel,
  resolveMonitorOnly,
  selectContainers,
} from 'outpost-package-updater';

import { applyRuntimeSettings, runtimeSettingsFromConfig } from '../config.js';
import { backupVolumeRefusal } from '../lib/backup-volume-refusal.js';
import { sendError, sendValidationError } from '../lib/http.js';
import { logError, logInfo, setDebugLogging } from '../lib/logger.js';
import {
  backupVolumeSelections,
  backupVolumesUpdate,
  checkStart,
  diagnosticsUpdate,
  runtimeSettings,
  updateStart,
} from '../lib/schema.js';
import { containerNamePattern } from '../regex.js';

import type {
  Routes_Dashboard_BuildContainerRows_AutoRemove,
  Routes_Dashboard_BuildContainerRows_BackupContext,
  Routes_Dashboard_BuildContainerRows_BackupVolumeMounts,
  Routes_Dashboard_BuildContainerRows_BackupVolumes,
  Routes_Dashboard_BuildContainerRows_ConfiguredImage,
  Routes_Dashboard_BuildContainerRows_Containers,
  Routes_Dashboard_BuildContainerRows_DatabaseImage,
  Routes_Dashboard_BuildContainerRows_Inspected,
  Routes_Dashboard_BuildContainerRows_InspectedAutoRemove,
  Routes_Dashboard_BuildContainerRows_InspectedConfiguredImage,
  Routes_Dashboard_BuildContainerRows_InspectedContainers,
  Routes_Dashboard_BuildContainerRows_InspectedNetworkMode,
  Routes_Dashboard_BuildContainerRows_IsSelf,
  Routes_Dashboard_BuildContainerRows_Labels,
  Routes_Dashboard_BuildContainerRows_LastReport,
  Routes_Dashboard_BuildContainerRows_LastResult,
  Routes_Dashboard_BuildContainerRows_Managed,
  Routes_Dashboard_BuildContainerRows_MonitorOnlyState,
  Routes_Dashboard_BuildContainerRows_Name,
  Routes_Dashboard_BuildContainerRows_NetworkMode,
  Routes_Dashboard_BuildContainerRows_Note,
  Routes_Dashboard_BuildContainerRows_Options,
  Routes_Dashboard_BuildContainerRows_OutpostDataVolumes,
  Routes_Dashboard_BuildContainerRows_Pinned,
  Routes_Dashboard_BuildContainerRows_Reports,
  Routes_Dashboard_BuildContainerRows_Returns,
  Routes_Dashboard_BuildContainerRows_Selection,
  Routes_Dashboard_BuildContainerRows_SettingPaths,
  Routes_Dashboard_BuildContainerRows_Skipped,
  Routes_Dashboard_BuildContainerRows_SummaryAutoRemove,
  Routes_Dashboard_BuildContainerRows_SummaryNetworkMode,
  Routes_Dashboard_BuildSettings_Config,
  Routes_Dashboard_BuildSettings_Returns,
  Routes_Dashboard_BuildSettings_TimeZone,
  Routes_Dashboard_FindOutpostDataVolumes_DataDirectory,
  Routes_Dashboard_FindOutpostDataVolumes_Destination,
  Routes_Dashboard_FindOutpostDataVolumes_HoldingMount,
  Routes_Dashboard_FindOutpostDataVolumes_Returns,
  Routes_Dashboard_FindOutpostDataVolumes_Self,
  Routes_Dashboard_Runner_Access,
  Routes_Dashboard_Runner_Config,
  Routes_Dashboard_Runner_Constructor_Dependencies,
  Routes_Dashboard_Runner_DescribeBackupVolumes_AllContainers,
  Routes_Dashboard_Runner_DescribeBackupVolumes_Container,
  Routes_Dashboard_Runner_DescribeBackupVolumes_Inspected,
  Routes_Dashboard_Runner_DescribeBackupVolumes_ListedContainers,
  Routes_Dashboard_Runner_DescribeBackupVolumes_Name,
  Routes_Dashboard_Runner_DescribeBackupVolumes_Paths,
  Routes_Dashboard_Runner_DescribeBackupVolumes_Returns,
  Routes_Dashboard_Runner_DescribeBackupVolumes_Self,
  Routes_Dashboard_Runner_DescribeBackupVolumes_SelfId,
  Routes_Dashboard_Runner_EventHeartbeatMilliseconds,
  Routes_Dashboard_Runner_GetOverview_Returns,
  Routes_Dashboard_Runner_GetOverview_Returns_TimeZone,
  Routes_Dashboard_Runner_History,
  Routes_Dashboard_Runner_InspectContainer,
  Routes_Dashboard_Runner_ListContainers,
  Routes_Dashboard_Runner_OnRuntimeSettingsChanged,
  Routes_Dashboard_Runner_Register_App,
  Routes_Dashboard_Runner_Register_Returns,
  Routes_Dashboard_Runner_RouteBackupVolumes_Described,
  Routes_Dashboard_Runner_RouteBackupVolumes_ErrorMessage,
  Routes_Dashboard_Runner_RouteBackupVolumes_Name,
  Routes_Dashboard_Runner_RouteBackupVolumes_Request,
  Routes_Dashboard_Runner_RouteBackupVolumes_Response,
  Routes_Dashboard_Runner_RouteBackupVolumes_Returns,
  Routes_Dashboard_Runner_RouteChecks_ContainerId,
  Routes_Dashboard_Runner_RouteChecks_Request,
  Routes_Dashboard_Runner_RouteChecks_RequestBody,
  Routes_Dashboard_Runner_RouteChecks_Response,
  Routes_Dashboard_Runner_RouteChecks_Returns,
  Routes_Dashboard_Runner_RouteChecks_Started,
  Routes_Dashboard_Runner_RouteChecks_Trigger,
  Routes_Dashboard_Runner_RouteContainers_Containers,
  Routes_Dashboard_Runner_RouteContainers_ErrorMessage,
  Routes_Dashboard_Runner_RouteContainers_InspectedContainers,
  Routes_Dashboard_Runner_RouteContainers_Request,
  Routes_Dashboard_Runner_RouteContainers_Response,
  Routes_Dashboard_Runner_RouteContainers_Returns,
  Routes_Dashboard_Runner_RouteDiagnostics_Request,
  Routes_Dashboard_Runner_RouteDiagnostics_Response,
  Routes_Dashboard_Runner_RouteDiagnostics_Returns,
  Routes_Dashboard_Runner_RouteEvents_Heartbeat,
  Routes_Dashboard_Runner_RouteEvents_Request,
  Routes_Dashboard_Runner_RouteEvents_Response,
  Routes_Dashboard_Runner_RouteEvents_Returns,
  Routes_Dashboard_Runner_RouteEvents_Unsubscribe,
  Routes_Dashboard_Runner_RouteHistory_Request,
  Routes_Dashboard_Runner_RouteHistory_Response,
  Routes_Dashboard_Runner_RouteHistory_Returns,
  Routes_Dashboard_Runner_RouteOverview_Request,
  Routes_Dashboard_Runner_RouteOverview_Response,
  Routes_Dashboard_Runner_RouteOverview_Returns,
  Routes_Dashboard_Runner_RouteSettings_Request,
  Routes_Dashboard_Runner_RouteSettings_Response,
  Routes_Dashboard_Runner_RouteSettings_Returns,
  Routes_Dashboard_Runner_RouteStatus_Request,
  Routes_Dashboard_Runner_RouteStatus_Response,
  Routes_Dashboard_Runner_RouteStatus_Returns,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_AllContainers,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_CheckedSelections,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Described,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_ErrorMessage,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_LimitMessage,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Mount,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Name,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Path,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Refusal,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Request,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_RequestBody,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Response,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Returns,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_SavedList,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_SavedPaths,
  Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Selections,
  Routes_Dashboard_Runner_RouteUpdateDiagnostics_Enabled,
  Routes_Dashboard_Runner_RouteUpdateDiagnostics_Request,
  Routes_Dashboard_Runner_RouteUpdateDiagnostics_RequestBody,
  Routes_Dashboard_Runner_RouteUpdateDiagnostics_Response,
  Routes_Dashboard_Runner_RouteUpdateDiagnostics_Returns,
  Routes_Dashboard_Runner_RouteUpdates_ContainerId,
  Routes_Dashboard_Runner_RouteUpdates_IsSelf,
  Routes_Dashboard_Runner_RouteUpdates_Request,
  Routes_Dashboard_Runner_RouteUpdates_RequestBody,
  Routes_Dashboard_Runner_RouteUpdates_Response,
  Routes_Dashboard_Runner_RouteUpdates_Returns,
  Routes_Dashboard_Runner_RouteUpdates_Rollback,
  Routes_Dashboard_Runner_RouteUpdates_Started,
  Routes_Dashboard_Runner_RouteUpdates_Trigger,
  Routes_Dashboard_Runner_RouteUpdateSettings_Request,
  Routes_Dashboard_Runner_RouteUpdateSettings_RequestBody,
  Routes_Dashboard_Runner_RouteUpdateSettings_Response,
  Routes_Dashboard_Runner_RouteUpdateSettings_Returns,
  Routes_Dashboard_Runner_Scheduler,
  Routes_Dashboard_Runner_State,
  Routes_Dashboard_Runner_WriteEvent_Data,
  Routes_Dashboard_Runner_WriteEvent_Lines,
  Routes_Dashboard_Runner_WriteEvent_Name,
  Routes_Dashboard_Runner_WriteEvent_Response,
  Routes_Dashboard_Runner_WriteEvent_Returns,
} from '../types/routes/dashboard.d.ts';

/**
 * Routes - Dashboard.
 *
 * Serves Outpost's overview, containers, history, settings, checks, and live events.
 * A browser session or an access token with the matching scope can call each route.
 *
 * @since 1.0.0
 */
export class Runner {
  /**
   * Routes - Dashboard - Access.
   *
   * Accepts a signed-in session or a token that holds the route's scope.
   * Starting a check from a session also needs the CSRF header.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #access: Routes_Dashboard_Runner_Access;

  /**
   * Routes - Dashboard - Config.
   *
   * Holds bootstrap paths and the live copy of persisted runtime behavior.
   * Saving settings updates this object so every runner reads the new values.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #config: Routes_Dashboard_Runner_Config;

  /**
   * Routes - Dashboard - Event Heartbeat Milliseconds.
   *
   * Sets how often an open event stream gets a comment line and a fresh access check.
   * Proxies keep the connection open, and a revoked caller stops receiving events.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #eventHeartbeatMilliseconds: Routes_Dashboard_Runner_EventHeartbeatMilliseconds;

  /**
   * Routes - Dashboard - History.
   *
   * Lists the saved check reports, newest first.
   * The container rows read each container's last result from it.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #history: Routes_Dashboard_Runner_History;

  /**
   * Routes - Dashboard - Inspect Container.
   *
   * Reads one container's full configuration from Docker.
   * Pinned images and network sharing only show up there.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #inspectContainer: Routes_Dashboard_Runner_InspectContainer;

  /**
   * Routes - Dashboard - List Containers.
   *
   * Lists the running containers from Docker for the containers view.
   * A failure means Docker can't be reached.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #listContainers: Routes_Dashboard_Runner_ListContainers;

  /**
   * Routes - Dashboard - On Runtime Settings Changed.
   *
   * Rebuilds the active cron job and any other process-level consumers after a save.
   * The optional callback keeps this route reusable in focused tests.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #onRuntimeSettingsChanged: Routes_Dashboard_Runner_OnRuntimeSettingsChanged;

  /**
   * Routes - Dashboard - Scheduler.
   *
   * Starts checks one at a time and reports whether one is running.
   * The event stream subscribes to its changes.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #scheduler: Routes_Dashboard_Runner_Scheduler;

  /**
   * Routes - Dashboard - State.
   *
   * Persists editable runtime settings in the same SQLite store as the dashboard account.
   * Bootstrap paths remain in config because they are needed before this store opens.
   *
   * @private
   *
   * @since 1.0.0
   */
  readonly #state: Routes_Dashboard_Runner_State;

  /**
   * Routes - Dashboard - Constructor.
   *
   * Binds the dashboard routes to the scheduler, history, Docker, and access checks.
   * No route is registered until register is called.
   *
   * @param {Routes_Dashboard_Runner_Constructor_Dependencies} dependencies - Dependencies.
   *
   * @since 1.0.0
   */
  public constructor(dependencies: Routes_Dashboard_Runner_Constructor_Dependencies) {
    this.#access = dependencies['access'];
    this.#config = dependencies['config'];
    this.#eventHeartbeatMilliseconds = dependencies['eventHeartbeatMilliseconds'] ?? 15000;
    this.#history = dependencies['history'];
    this.#inspectContainer = dependencies['inspectContainer'];
    this.#listContainers = dependencies['listContainers'];
    this.#onRuntimeSettingsChanged = dependencies['onRuntimeSettingsChanged'];
    this.#scheduler = dependencies['scheduler'];
    this.#state = dependencies['state'];

    return;
  }

  /**
   * Routes - Dashboard - Register.
   *
   * Installs the dashboard routes behind the session-or-scope check.
   * Lists use the shared items envelope.
   *
   * @param {Routes_Dashboard_Runner_Register_App} app - App.
   *
   * @returns {Routes_Dashboard_Runner_Register_Returns}
   *
   * @since 1.0.0
   */
  public register(app: Routes_Dashboard_Runner_Register_App): Routes_Dashboard_Runner_Register_Returns {
    app.get('/api/v1/overview', this.#access.requireScope('status:read', false), this['routeOverview'].bind(this));

    app.get('/api/v1/containers', this.#access.requireScope('status:read', false), this['routeContainers'].bind(this));

    app.get('/api/v1/containers/:name/backup-volumes', this.#access.requireScope('status:read', false), this['routeBackupVolumes'].bind(this));

    app.put('/api/v1/containers/:name/backup-volumes', this.#access.requireSession(true), this['routeUpdateBackupVolumes'].bind(this));

    app.get('/api/v1/history', this.#access.requireScope('status:read', false), this['routeHistory'].bind(this));

    app.get('/api/v1/settings', this.#access.requireScope('status:read', false), this['routeSettings'].bind(this));

    app.put('/api/v1/settings', this.#access.requireSession(true), this['routeUpdateSettings'].bind(this));

    app.get('/api/v1/diagnostics', this.#access.requireSession(false), this['routeDiagnostics'].bind(this));

    app.put('/api/v1/diagnostics', this.#access.requireSession(true), this['routeUpdateDiagnostics'].bind(this));

    app.post('/api/v1/checks', this.#access.requireScope('updates:run', true), this['routeChecks'].bind(this));

    app.post('/api/v1/updates', this.#access.requireScope('updates:run', true), this['routeUpdates'].bind(this));

    app.get('/api/v1/status', this.#access.requireScope('status:read', false), this['routeStatus'].bind(this));

    app.get('/api/v1/events', this.#access.requireScope('status:read', false), this['routeEvents'].bind(this));

    return;
  }

  /**
   * Routes - Dashboard - Get Overview.
   *
   * Combines the scheduler state with the schedule and update mode.
   * The overview route and every state event send this same object.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_GetOverview_Returns}
   *
   * @since 1.0.0
   */
  private getOverview(): Routes_Dashboard_Runner_GetOverview_Returns {
    // The schedule runs in this process's time zone, which TZ sets (UTC in the image).
    const timeZone: Routes_Dashboard_Runner_GetOverview_Returns_TimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return {
      ...this.#scheduler.getState(),
      schedule: this.#config['schedule'],
      timeZone,
      labelMode: this.#config['updater']['labelMode'],
      monitorOnly: this.#config['updater']['monitorOnly'],
    };
  }

  /**
   * Routes - Dashboard - Route Checks.
   *
   * Checks every managed container, or the one container named, by resolving
   * registry digests without pulling images or recreating containers.
   *
   * @param {Routes_Dashboard_Runner_RouteChecks_Request}  request  - Request.
   * @param {Routes_Dashboard_Runner_RouteChecks_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteChecks_Returns}
   *
   * @since 1.1.0
   */
  private routeChecks(request: Routes_Dashboard_Runner_RouteChecks_Request, response: Routes_Dashboard_Runner_RouteChecks_Response): Routes_Dashboard_Runner_RouteChecks_Returns {
    const requestBody: Routes_Dashboard_Runner_RouteChecks_RequestBody = checkStart.safeParse(request.body ?? {});

    if (requestBody['success'] === false) {
      sendValidationError(response, 422, requestBody['error'], 'Check the highlighted fields.');

      return;
    }

    const containerId: Routes_Dashboard_Runner_RouteChecks_ContainerId = requestBody['data']['containerId'];
    const trigger: Routes_Dashboard_Runner_RouteChecks_Trigger = (response.locals['personalAccessToken'] === undefined) ? 'dashboard' : 'api';
    const started: Routes_Dashboard_Runner_RouteChecks_Started = this.#scheduler.trigger(trigger, (containerId === undefined) ? undefined : [containerId], 'check');

    if (started === false) {
      sendError(response, 409, 'check_running', 'A check or update is already running.');

      return;
    }

    response.status(202).json({
      started: true,
    });

    return;
  }

  /**
   * Routes - Dashboard - Route Updates.
   *
   * Applies updates to every managed container, or to the one container named.
   * Only one check or update runs at a time, so a second request gets a conflict.
   *
   * @param {Routes_Dashboard_Runner_RouteUpdates_Request}  request  - Request.
   * @param {Routes_Dashboard_Runner_RouteUpdates_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteUpdates_Returns}
   *
   * @since 1.1.0
   */
  private routeUpdates(request: Routes_Dashboard_Runner_RouteUpdates_Request, response: Routes_Dashboard_Runner_RouteUpdates_Response): Routes_Dashboard_Runner_RouteUpdates_Returns {
    const requestBody: Routes_Dashboard_Runner_RouteUpdates_RequestBody = updateStart.safeParse(request.body ?? {});

    if (requestBody['success'] === false) {
      sendValidationError(response, 422, requestBody['error'], 'Check the highlighted fields.');

      return;
    }

    const containerId: Routes_Dashboard_Runner_RouteUpdates_ContainerId = requestBody['data']['containerId'];
    const rollback: Routes_Dashboard_Runner_RouteUpdates_Rollback = requestBody['data']['rollback'];

    if (rollback === false && containerId === undefined) {
      sendError(response, 422, 'invalid_request', 'Rollback can only be disabled for one container at a time. Send containerId with rollback set to false.');

      return;
    }

    const selfId: Routes_Dashboard_Runner_RouteUpdates_ContainerId = this.#config['updater']['selfId'];
    const isSelf: Routes_Dashboard_Runner_RouteUpdates_IsSelf = (
      rollback === false
      && containerId !== undefined
      && selfId !== undefined
      && (
        containerId.startsWith(selfId)
        || selfId.startsWith(containerId)
      )
    );

    if (isSelf === true) {
      sendError(response, 422, 'invalid_request', 'Rollback cannot be disabled when updating Outpost itself.');

      return;
    }

    const trigger: Routes_Dashboard_Runner_RouteUpdates_Trigger = (response.locals['personalAccessToken'] === undefined) ? 'dashboard' : 'api';
    const started: Routes_Dashboard_Runner_RouteUpdates_Started = this.#scheduler.trigger(trigger, (containerId === undefined) ? undefined : [containerId], 'update', rollback);

    if (started === false) {
      sendError(response, 409, 'check_running', 'A check or update is already running.');

      return;
    }

    response.status(202).json({
      started: true,
    });

    return;
  }

  /**
   * Routes - Dashboard - Describe Backup Volumes.
   *
   * Reads one container's Backup volumes setting and every mount it has, with
   * whether each can be backed up. Returns undefined for an unknown name.
   *
   * @param {Routes_Dashboard_Runner_DescribeBackupVolumes_Name}             name               - Name.
   * @param {Routes_Dashboard_Runner_DescribeBackupVolumes_ListedContainers} [listedContainers] - Listed containers.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_DescribeBackupVolumes_Returns}
   *
   * @since 1.3.0
   */
  private async describeBackupVolumes(name: Routes_Dashboard_Runner_DescribeBackupVolumes_Name, listedContainers?: Routes_Dashboard_Runner_DescribeBackupVolumes_ListedContainers): Routes_Dashboard_Runner_DescribeBackupVolumes_Returns {
    if (containerNamePattern.test(name) === false) {
      return undefined;
    }

    const allContainers: Routes_Dashboard_Runner_DescribeBackupVolumes_AllContainers = listedContainers ?? await this.#listContainers(true);
    const container: Routes_Dashboard_Runner_DescribeBackupVolumes_Container = allContainers.find((candidate) => candidate['Names'].some((candidateName) => candidateName.replace('/', '') === name));

    if (container === undefined) {
      return undefined;
    }

    const inspected: Routes_Dashboard_Runner_DescribeBackupVolumes_Inspected = await this.#inspectContainer(container['Id']);
    const selfId: Routes_Dashboard_Runner_DescribeBackupVolumes_SelfId = this.#config['updater']['selfId'];
    const self: Routes_Dashboard_Runner_DescribeBackupVolumes_Self = (selfId === undefined) ? undefined : await this.#inspectContainer(selfId).catch(() => undefined);
    const paths: Routes_Dashboard_Runner_DescribeBackupVolumes_Paths = chosenBackupPaths(this.#config['updater']['backupVolumeSelections'], name);

    return {
      container: name,
      mounts: describeBackupVolumeMounts({
        containerId: container['Id'],
        mounts: inspected['Mounts'] ?? [],
        labelValue: (container['Labels'] ?? {})[BACKUP_VOLUMES_LABEL],
        settingPaths: paths,
        allContainers,
        outpostDataVolumes: findOutpostDataVolumes(self, this.#config['dataDirectory']),
      }),
      paths,
    };
  }

  /**
   * Routes - Dashboard - Route Backup Volumes.
   *
   * Returns one container's Backup volumes setting with every mount it has,
   * whether each can be backed up, and which ones the label already chose.
   *
   * @param {Routes_Dashboard_Runner_RouteBackupVolumes_Request}  request  - Request.
   * @param {Routes_Dashboard_Runner_RouteBackupVolumes_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteBackupVolumes_Returns}
   *
   * @since 1.3.0
   */
  private async routeBackupVolumes(request: Routes_Dashboard_Runner_RouteBackupVolumes_Request, response: Routes_Dashboard_Runner_RouteBackupVolumes_Response): Routes_Dashboard_Runner_RouteBackupVolumes_Returns {
    const name: Routes_Dashboard_Runner_RouteBackupVolumes_Name = String(request.params['name'] ?? '');

    try {
      const described: Routes_Dashboard_Runner_RouteBackupVolumes_Described = await this.describeBackupVolumes(name);

      if (described === undefined) {
        sendError(response, 404, 'container_not_found', `Outpost can't find a container named ${name}.`);

        return;
      }

      response.json(described);
    } catch (error) {
      const errorMessage: Routes_Dashboard_Runner_RouteBackupVolumes_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      logError('dashboard', `Could not read the backup volumes of ${name}: ${errorMessage}`);

      sendError(response, 502, 'docker_unreachable', 'Outpost can\'t reach Docker. Check that the Docker socket is mounted.');
    }

    return;
  }

  /**
   * Routes - Dashboard - Route Update Backup Volumes.
   *
   * Saves the paths chosen for one container by its name. Every path must be
   * one of its mounts that can be backed up; paths the label sets are kept by
   * the label and not saved again. Other containers' choices are kept until cleared.
   *
   * @param {Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Request}  request  - Request.
   * @param {Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Returns}
   *
   * @since 1.3.0
   */
  private async routeUpdateBackupVolumes(request: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Request, response: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Response): Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Returns {
    const name: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Name = String(request.params['name'] ?? '');
    const requestBody: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_RequestBody = backupVolumesUpdate.safeParse(request.body ?? {});

    if (requestBody['success'] === false) {
      sendValidationError(response, 422, requestBody['error'], 'Check the highlighted fields.');

      return;
    }

    try {
      const allContainers: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_AllContainers = await this.#listContainers(true);
      const described: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Described = await this.describeBackupVolumes(name, allContainers);

      if (described === undefined) {
        sendError(response, 404, 'container_not_found', `Outpost can't find a container named ${name}.`);

        return;
      }

      const savedPaths: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_SavedPaths = [];

      for (const requestedPath of requestBody['data']['paths']) {
        const path: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Path = normalizeMountPath(requestedPath);
        const mount: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Mount = described['mounts'].find((candidate) => candidate['path'] === path);
        const refusal: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Refusal = backupVolumeRefusal(name, path, mount);

        if (refusal !== undefined) {
          sendError(response, 422, 'invalid_request', refusal, [{
            field: 'paths',
            message: refusal,
            path: ['paths'],
          }]);

          return;
        }

        if (
          mount !== undefined
          && mount['source'] !== 'label'
          && savedPaths.includes(path) === false
        ) {
          savedPaths.push(path);
        }
      }

      // Choices are kept by name until cleared, so a container that is removed and recreated keeps its choice.
      const selections: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_Selections = this.#state.getBackupVolumeSelections();

      Reflect.set(selections, name, savedPaths);

      const checkedSelections: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_CheckedSelections = backupVolumeSelections.safeParse(selections);

      if (checkedSelections['success'] === false) {
        const limitMessage: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_LimitMessage = 'Outpost keeps Backup volumes for up to 1000 containers. Clear the setting on a container you no longer use, then save again.';

        sendError(response, 422, 'invalid_request', limitMessage, [{
          field: 'paths',
          message: limitMessage,
          path: ['paths'],
        }]);

        return;
      }

      this.#state.setBackupVolumeSelections(checkedSelections['data']);

      Reflect.set(this.#config['updater'], 'backupVolumeSelections', this.#state.getBackupVolumeSelections());

      const savedList: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_SavedList = (savedPaths.length === 0) ? 'none' : savedPaths.join(', ');

      logInfo('dashboard', `Saved the backup volumes of ${name}: ${savedList}`);

      response.json(await this.describeBackupVolumes(name));
    } catch (error) {
      const errorMessage: Routes_Dashboard_Runner_RouteUpdateBackupVolumes_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      logError('dashboard', `Could not save the backup volumes of ${name}: ${errorMessage}`);

      sendError(response, 502, 'docker_unreachable', 'Outpost can\'t reach Docker. Check that the Docker socket is mounted.');
    }

    return;
  }

  /**
   * Routes - Dashboard - Route Containers.
   *
   * Lists every running container with whether Outpost manages it and why not.
   * Each row also shows that container's result from its most recent check.
   *
   * @param {Routes_Dashboard_Runner_RouteContainers_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteContainers_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteContainers_Returns}
   *
   * @since 1.0.0
   */
  private async routeContainers(_request: Routes_Dashboard_Runner_RouteContainers_Request, response: Routes_Dashboard_Runner_RouteContainers_Response): Routes_Dashboard_Runner_RouteContainers_Returns {
    try {
      const containers: Routes_Dashboard_Runner_RouteContainers_Containers = await this.#listContainers();
      const allContainers: Routes_Dashboard_Runner_RouteContainers_Containers = await this.#listContainers(true);
      const inspectedContainers: Routes_Dashboard_Runner_RouteContainers_InspectedContainers = await Promise.all(containers.map(async (container) => this.#inspectContainer(container['Id'])));

      response.json({
        items: buildContainerRows(containers, this.#config['updater'], this.#history.list(), inspectedContainers, {
          allContainers,
          dataDirectory: this.#config['dataDirectory'],
          selections: this.#config['updater']['backupVolumeSelections'] ?? {},
        }),
      });
    } catch (error) {
      const errorMessage: Routes_Dashboard_Runner_RouteContainers_ErrorMessage = (error instanceof Error) ? error['message'] : String(error);

      logError('dashboard', `Could not list containers: ${errorMessage}`);

      sendError(response, 502, 'docker_unreachable', 'Outpost can\'t reach Docker. Check that the Docker socket is mounted.');
    }

    return;
  }

  /**
   * Routes - Dashboard - Route Events.
   *
   * Streams the scheduler state on connect and on every change, and each finished check.
   * A comment line every heartbeat keeps proxies from closing the connection.
   *
   * @param {Routes_Dashboard_Runner_RouteEvents_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteEvents_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteEvents_Returns}
   *
   * @since 1.0.0
   */
  private routeEvents(_request: Routes_Dashboard_Runner_RouteEvents_Request, response: Routes_Dashboard_Runner_RouteEvents_Response): Routes_Dashboard_Runner_RouteEvents_Returns {
    response.status(200);

    response.set({
      'Cache-Control': 'no-store',
      'Content-Type': 'text/event-stream; charset=utf-8',
      'X-Accel-Buffering': 'no',
    });

    response.flushHeaders();

    response.write('retry: 3000\n\n');

    this.writeEvent(response, 'state', this.getOverview());

    const unsubscribe: Routes_Dashboard_Runner_RouteEvents_Unsubscribe = this.#scheduler.subscribe((event) => {
      if (event['type'] === 'check') {
        this.writeEvent(response, 'check', event['report']);

        return;
      }

      this.writeEvent(response, 'state', this.getOverview());

      return;
    });

    // Each heartbeat also rechecks the caller, so a signed-out session or revoked token stops here.
    const heartbeat: Routes_Dashboard_Runner_RouteEvents_Heartbeat = setInterval(() => {
      if (this.#access.hasActivePrincipal(response, 'status:read') === false) {
        response.end();

        return;
      }

      response.write(': keep-alive\n\n');

      return;
    }, this.#eventHeartbeatMilliseconds);

    heartbeat.unref();

    response.on('close', () => {
      clearInterval(heartbeat);

      unsubscribe();

      return;
    });

    return;
  }

  /**
   * Routes - Dashboard - Route History.
   *
   * Returns the saved check reports, newest first.
   * The history keeps the last 50 checks.
   *
   * @param {Routes_Dashboard_Runner_RouteHistory_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteHistory_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteHistory_Returns}
   *
   * @since 1.0.0
   */
  private routeHistory(_request: Routes_Dashboard_Runner_RouteHistory_Request, response: Routes_Dashboard_Runner_RouteHistory_Response): Routes_Dashboard_Runner_RouteHistory_Returns {
    response.json({
      items: this.#history.list(),
    });

    return;
  }

  /**
   * Routes - Dashboard - Route Overview.
   *
   * Returns the scheduler state with the schedule and update mode.
   * Live changes to the same object arrive through the event stream.
   *
   * @param {Routes_Dashboard_Runner_RouteOverview_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteOverview_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteOverview_Returns}
   *
   * @since 1.0.0
   */
  private routeOverview(_request: Routes_Dashboard_Runner_RouteOverview_Request, response: Routes_Dashboard_Runner_RouteOverview_Response): Routes_Dashboard_Runner_RouteOverview_Returns {
    response.json(this.getOverview());

    return;
  }

  /**
   * Routes - Dashboard - Route Settings.
   *
   * Returns editable runtime behavior and read-only container bootstrap details.
   * Scoped tokens may read this document but cannot change it.
   *
   * @param {Routes_Dashboard_Runner_RouteSettings_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteSettings_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteSettings_Returns}
   *
   * @since 1.0.0
   */
  private routeSettings(_request: Routes_Dashboard_Runner_RouteSettings_Request, response: Routes_Dashboard_Runner_RouteSettings_Response): Routes_Dashboard_Runner_RouteSettings_Returns {
    response.json(buildSettings(this.#config));

    return;
  }

  /**
   * Routes - Dashboard - Route Update Settings.
   *
   * Validates and persists editable behavior, then applies it to the running process.
   * Container bootstrap paths remain outside this endpoint.
   *
   * @param {Routes_Dashboard_Runner_RouteUpdateSettings_Request}  request  - Request.
   * @param {Routes_Dashboard_Runner_RouteUpdateSettings_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteUpdateSettings_Returns}
   *
   * @since 1.0.0
   */
  private routeUpdateSettings(request: Routes_Dashboard_Runner_RouteUpdateSettings_Request, response: Routes_Dashboard_Runner_RouteUpdateSettings_Response): Routes_Dashboard_Runner_RouteUpdateSettings_Returns {
    const requestBody: Routes_Dashboard_Runner_RouteUpdateSettings_RequestBody = runtimeSettings.safeParse(request.body ?? {});

    if (requestBody['success'] === false) {
      sendValidationError(response, 422, requestBody['error'], 'Check the highlighted fields.');

      return;
    }

    this.#state.setRuntimeSettings(requestBody['data']);

    applyRuntimeSettings(this.#config, requestBody['data']);

    if (this.#onRuntimeSettingsChanged !== undefined) {
      this.#onRuntimeSettingsChanged(requestBody['data']);
    }

    response.json(buildSettings(this.#config));

    return;
  }

  /**
   * Routes - Dashboard - Route Diagnostics.
   *
   * Reports whether Debug logging is on for the Settings page's switch.
   * The setting is the same for every session.
   *
   * @param {Routes_Dashboard_Runner_RouteDiagnostics_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteDiagnostics_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteDiagnostics_Returns}
   *
   * @since 1.1.0
   */
  private routeDiagnostics(_request: Routes_Dashboard_Runner_RouteDiagnostics_Request, response: Routes_Dashboard_Runner_RouteDiagnostics_Response): Routes_Dashboard_Runner_RouteDiagnostics_Returns {
    response.json({
      debugLogging: this.#state.getDebugLogging(),
    });

    return;
  }

  /**
   * Routes - Dashboard - Route Update Diagnostics.
   *
   * Turns Debug logging on or off, saves it, and applies it to the running logger.
   * A real change logs debug logging is on or off, so the log shows where DEBUG lines start.
   *
   * @param {Routes_Dashboard_Runner_RouteUpdateDiagnostics_Request}  request  - Request.
   * @param {Routes_Dashboard_Runner_RouteUpdateDiagnostics_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteUpdateDiagnostics_Returns}
   *
   * @since 1.1.0
   */
  private routeUpdateDiagnostics(request: Routes_Dashboard_Runner_RouteUpdateDiagnostics_Request, response: Routes_Dashboard_Runner_RouteUpdateDiagnostics_Response): Routes_Dashboard_Runner_RouteUpdateDiagnostics_Returns {
    const requestBody: Routes_Dashboard_Runner_RouteUpdateDiagnostics_RequestBody = diagnosticsUpdate.safeParse(request.body ?? {});

    if (requestBody['success'] === false) {
      sendValidationError(response, 422, requestBody['error'], 'Choose whether debug logging is on or off.');

      return;
    }

    const enabled: Routes_Dashboard_Runner_RouteUpdateDiagnostics_Enabled = requestBody['data']['debugLogging'];

    if (enabled !== this.#state.getDebugLogging()) {
      this.#state.setDebugLogging(enabled);

      setDebugLogging(enabled);

      logInfo('dashboard', (enabled === true) ? 'Debug logging is on.' : 'Debug logging is off.');
    }

    response.json({
      debugLogging: enabled,
    });

    return;
  }

  /**
   * Routes - Dashboard - Route Status.
   *
   * Returns the scheduler state, the same body as the Watchtower-style status route.
   * The overview adds the schedule and update mode to it.
   *
   * @param {Routes_Dashboard_Runner_RouteStatus_Request}  _request - Request.
   * @param {Routes_Dashboard_Runner_RouteStatus_Response} response - Response.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_RouteStatus_Returns}
   *
   * @since 1.0.0
   */
  private routeStatus(_request: Routes_Dashboard_Runner_RouteStatus_Request, response: Routes_Dashboard_Runner_RouteStatus_Response): Routes_Dashboard_Runner_RouteStatus_Returns {
    response.json(this.#scheduler.getState());

    return;
  }

  /**
   * Routes - Dashboard - Write Event.
   *
   * Writes one named server-sent event with its JSON data.
   * JSON never contains a raw line break, so the data fits on one line.
   *
   * @param {Routes_Dashboard_Runner_WriteEvent_Response} response - Response.
   * @param {Routes_Dashboard_Runner_WriteEvent_Name}     name     - Name.
   * @param {Routes_Dashboard_Runner_WriteEvent_Data}     data     - Data.
   *
   * @private
   *
   * @returns {Routes_Dashboard_Runner_WriteEvent_Returns}
   *
   * @since 1.0.0
   */
  private writeEvent(response: Routes_Dashboard_Runner_WriteEvent_Response, name: Routes_Dashboard_Runner_WriteEvent_Name, data: Routes_Dashboard_Runner_WriteEvent_Data): Routes_Dashboard_Runner_WriteEvent_Returns {
    const lines: Routes_Dashboard_Runner_WriteEvent_Lines = [
      `event: ${name}`,
      `data: ${JSON.stringify(data)}`,
      '',
      '',
    ];

    response.write(lines.join('\n'));

    return;
  }
}

/**
 * Routes - Dashboard - Build Container Rows.
 *
 * Merges running containers with label rules, inspected configuration,
 * and saved history so every row shows its own most recent result and
 * permanent skip reasons never get update buttons.
 *
 * @param {Routes_Dashboard_BuildContainerRows_Containers}          containers          - Containers.
 * @param {Routes_Dashboard_BuildContainerRows_Options}             options             - Options.
 * @param {Routes_Dashboard_BuildContainerRows_Reports}             reports             - Reports.
 * @param {Routes_Dashboard_BuildContainerRows_InspectedContainers} inspectedContainers - Inspected containers.
 * @param {Routes_Dashboard_BuildContainerRows_BackupContext}       [backupContext]     - Backup context.
 *
 * @returns {Routes_Dashboard_BuildContainerRows_Returns}
 *
 * @since 0.0.1
 */
export function buildContainerRows(containers: Routes_Dashboard_BuildContainerRows_Containers, options: Routes_Dashboard_BuildContainerRows_Options, reports: Routes_Dashboard_BuildContainerRows_Reports, inspectedContainers: Routes_Dashboard_BuildContainerRows_InspectedContainers, backupContext?: Routes_Dashboard_BuildContainerRows_BackupContext): Routes_Dashboard_BuildContainerRows_Returns {
  const selection: Routes_Dashboard_BuildContainerRows_Selection = selectContainers(containers, options);
  const selfInspected: Routes_Dashboard_BuildContainerRows_Inspected = (options['selfId'] === undefined) ? undefined : inspectedContainers.find((candidate) => options['selfId'] !== undefined && candidate['Id'].startsWith(options['selfId']) === true);
  const outpostDataVolumes: Routes_Dashboard_BuildContainerRows_OutpostDataVolumes = (backupContext === undefined) ? [] : findOutpostDataVolumes(selfInspected, backupContext['dataDirectory']);

  return containers.map((container) => {
    const name: Routes_Dashboard_BuildContainerRows_Name = (container['Names'][0] ?? container['Id']).replace('/', '');
    const labels: Routes_Dashboard_BuildContainerRows_Labels = container['Labels'] ?? {};
    const inspected: Routes_Dashboard_BuildContainerRows_Inspected = inspectedContainers.find((candidate) => candidate['Id'] === container['Id']);
    const inspectedNetworkMode: Routes_Dashboard_BuildContainerRows_InspectedNetworkMode = (inspected === undefined) ? undefined : inspected['HostConfig']['NetworkMode'];
    const summaryNetworkMode: Routes_Dashboard_BuildContainerRows_SummaryNetworkMode = (container['HostConfig'] === undefined) ? undefined : container['HostConfig']['NetworkMode'];
    const networkMode: Routes_Dashboard_BuildContainerRows_NetworkMode = inspectedNetworkMode
      ?? summaryNetworkMode
      ?? '';
    const inspectedAutoRemove: Routes_Dashboard_BuildContainerRows_InspectedAutoRemove = inspected !== undefined && inspected['HostConfig']['AutoRemove'] === true;
    const summaryAutoRemove: Routes_Dashboard_BuildContainerRows_SummaryAutoRemove = container['HostConfig'] !== undefined && container['HostConfig']['AutoRemove'] === true;
    const autoRemove: Routes_Dashboard_BuildContainerRows_AutoRemove = inspectedAutoRemove === true || summaryAutoRemove === true;
    const inspectedConfiguredImage: Routes_Dashboard_BuildContainerRows_InspectedConfiguredImage = (inspected === undefined) ? undefined : inspected['Config']['Image'];
    const configuredImage: Routes_Dashboard_BuildContainerRows_ConfiguredImage = inspectedConfiguredImage ?? container['Image'];
    const monitorOnlyState: Routes_Dashboard_BuildContainerRows_MonitorOnlyState = resolveMonitorOnly(configuredImage, labels, options);
    const databaseImage: Routes_Dashboard_BuildContainerRows_DatabaseImage = isDatabaseImage(configuredImage);
    const settingPaths: Routes_Dashboard_BuildContainerRows_SettingPaths = (backupContext === undefined) ? [] : chosenBackupPaths(backupContext['selections'], name).map((path) => normalizeMountPath(path));
    const backupVolumes: Routes_Dashboard_BuildContainerRows_BackupVolumes = [...new Set([
      ...parseBackupVolumesLabel(labels[BACKUP_VOLUMES_LABEL]),
      ...settingPaths,
    ])];
    const backupVolumeMounts: Routes_Dashboard_BuildContainerRows_BackupVolumeMounts = describeBackupVolumeMounts({
      containerId: container['Id'],
      mounts: (inspected === undefined) ? [] : (inspected['Mounts'] ?? []),
      labelValue: labels[BACKUP_VOLUMES_LABEL],
      settingPaths,
      allContainers: (backupContext === undefined) ? [] : backupContext['allContainers'],
      outpostDataVolumes,
    });
    const pinned: Routes_Dashboard_BuildContainerRows_Pinned = configuredImage.includes('@') === true || configuredImage.startsWith('sha256:') === true;
    const skipped: Routes_Dashboard_BuildContainerRows_Skipped = selection['skipped'].find((result) => result['container'] === name);
    const managed: Routes_Dashboard_BuildContainerRows_Managed = selection['candidates'].some((candidate) => candidate['Id'] === container['Id'])
      && pinned === false
      && networkMode.startsWith('container:') === false
      && autoRemove === false;
    const isSelf: Routes_Dashboard_BuildContainerRows_IsSelf = options['selfId'] !== undefined && container['Id'].startsWith(options['selfId']);
    const lastReport: Routes_Dashboard_BuildContainerRows_LastReport = reports.find((report) => report['results'].some((result) => result['container'] === name));
    const lastResult: Routes_Dashboard_BuildContainerRows_LastResult = (lastReport === undefined) ? undefined : lastReport['results'].find((result) => result['container'] === name);
    let note: Routes_Dashboard_BuildContainerRows_Note = 'Managed';

    if (labels[ENABLE_LABEL] === 'false') {
      note = 'Opted out by label';
    } else if (pinned === true) {
      note = 'Pinned image';
    } else if (networkMode.startsWith('container:') === true) {
      note = 'Shared network namespace';
    } else if (skipped !== undefined && skipped['detail'] === 'Has containers sharing its network namespace') {
      note = 'Network namespace owner';
    } else if (autoRemove === true) {
      note = 'Automatic removal enabled';
    } else if (skipped !== undefined && skipped['detail'] === 'Outpost couldn\'t find its own container, so it leaves Outpost containers alone') {
      note = 'Outpost container';
    } else if (managed === false) {
      note = 'Not opted in';
    }

    return {
      id: container['Id'].slice(0, 12),
      fullId: container['Id'],
      name,
      image: container['Image'],
      state: container['State'],
      managed,
      note,
      self: isSelf,
      monitorOnly: monitorOnlyState['monitorOnly'],
      monitorOnlyReason: monitorOnlyState['reason'],
      databaseImage,
      backupVolumes,
      backupVolumeMounts,
      lastAction: (lastResult !== undefined && lastReport !== undefined) ? (lastReport['action'] ?? 'update') : undefined,
      lastStatus: (lastResult !== undefined) ? lastResult['status'] : undefined,
      lastDetail: (lastResult !== undefined) ? lastResult['detail'] : undefined,
      lastSummary: (lastResult !== undefined) ? lastResult['summary'] : undefined,
      lastCheckedAt: (lastResult !== undefined && lastReport !== undefined) ? lastReport['finishedAt'] : undefined,
    };
  }).sort((a, b) => a['name'].localeCompare(b['name']));
}

/**
 * Routes - Dashboard - Find Outpost Data Volumes.
 *
 * Names the Docker volume that holds Outpost's data folder, which the Backup
 * volumes setting never offers because emptying it would delete Outpost's data.
 *
 * @param {Routes_Dashboard_FindOutpostDataVolumes_Self}          self          - Self.
 * @param {Routes_Dashboard_FindOutpostDataVolumes_DataDirectory} dataDirectory - Data directory.
 *
 * @returns {Routes_Dashboard_FindOutpostDataVolumes_Returns}
 *
 * @since 1.3.0
 */
export function findOutpostDataVolumes(self: Routes_Dashboard_FindOutpostDataVolumes_Self, dataDirectory: Routes_Dashboard_FindOutpostDataVolumes_DataDirectory): Routes_Dashboard_FindOutpostDataVolumes_Returns {
  let holdingMount: Routes_Dashboard_FindOutpostDataVolumes_HoldingMount = undefined;

  for (const mount of (self === undefined) ? [] : (self['Mounts'] ?? [])) {
    const destination: Routes_Dashboard_FindOutpostDataVolumes_Destination = normalizeMountPath(mount['Destination']);

    if (
      (
        dataDirectory === destination
        || dataDirectory.startsWith(`${destination}/`) === true
      )
      && (
        holdingMount === undefined
        || destination.length > normalizeMountPath(holdingMount['Destination']).length
      )
    ) {
      holdingMount = mount;
    }
  }

  if (
    holdingMount === undefined
    || holdingMount['Type'] !== 'volume'
    || holdingMount['Name'] === undefined
  ) {
    return [];
  }

  return [holdingMount['Name']];
}

/**
 * Routes - Dashboard - Build Settings.
 *
 * Returns editable behavior separately from read-only container bootstrap details.
 * Secret values and obsolete environment options never enter this response.
 *
 * @param {Routes_Dashboard_BuildSettings_Config} config - Config.
 *
 * @returns {Routes_Dashboard_BuildSettings_Returns}
 *
 * @since 0.0.1
 */
export function buildSettings(config: Routes_Dashboard_BuildSettings_Config): Routes_Dashboard_BuildSettings_Returns {
  // The cron job runs in this process's time zone, which TZ sets (UTC in the image).
  const timeZone: Routes_Dashboard_BuildSettings_TimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  return {
    runtime: runtimeSettingsFromConfig(config),
    system: {
      dataDirectory: config['dataDirectory'],
      dockerHost: config['dockerHost'],
      timeZone,
    },
  };
}
