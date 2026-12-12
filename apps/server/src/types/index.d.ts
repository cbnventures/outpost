import type { DockerEngine } from 'outpost-package-docker-engine';

import type { Config_LoadConfig_Settings } from './config.d.ts';
import type { Startup_StartServer_Handle } from './startup.d.ts';

/**
 * Index.
 *
 * @since 0.0.1
 */
export type Index_Config = Config_LoadConfig_Settings;

export type Index_Engine = DockerEngine;

export type Index_Started = Startup_StartServer_Handle;
