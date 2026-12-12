import { DockerEngine } from 'outpost-package-docker-engine';

import { loadConfig } from './config.js';
import { timedEngine } from './lib/debug-timing.js';
import { startServer } from './startup.js';

import type {
  Index_Config,
  Index_Engine,
  Index_Started,
} from './types/index.d.ts';

/**
 * Index - Config.
 *
 * Settings validated from the environment. Startup stops here with a
 * readable message when a value is invalid.
 *
 * @since 0.0.1
 */
const config: Index_Config = loadConfig(process.env);

/**
 * Index - Engine.
 *
 * Docker Engine client for the mounted socket (or DOCKER_HOST), shared
 * by every update cycle.
 *
 * @since 0.0.1
 */
const engine: Index_Engine = timedEngine(new DockerEngine(config['dockerHost']));

/**
 * Index - Started.
 *
 * Running HTTP server handle and Docker initialization promise. Binding
 * happens before Docker Engine calls so /health responds during slow boots.
 *
 * @since 1.2.6
 */
const started: Index_Started = await startServer(config, engine);

await started['ready'];
