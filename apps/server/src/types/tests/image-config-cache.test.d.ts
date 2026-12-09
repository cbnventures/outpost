import type {
  DockerContainerConfig,
  DockerEngine,
} from 'outpost-package-docker-engine';
import type { Mock } from 'vitest';

import type { Runner as Handoff } from '../../handoff.js';
import type { Runner } from '../../image-config-cache.js';

/**
 * Tests - Image Config Cache.
 *
 * @since 1.1.0
 */
export type Tests_ImageConfigCache_Directory = string;

export type Tests_ImageConfigCache_ImageConfig = DockerContainerConfig;

export type Tests_ImageConfigCache_Cache = Runner;

export type Tests_ImageConfigCache_Engine = {
  inspectImage: Mock<DockerEngine['inspectImage']>;
};

export type Tests_ImageConfigCache_PruneEngine = {
  listContainers: Mock<DockerEngine['listContainers']>;
};

export type Tests_ImageConfigCache_PruneHandoff = {
  read: Mock<Handoff['read']>;
};
