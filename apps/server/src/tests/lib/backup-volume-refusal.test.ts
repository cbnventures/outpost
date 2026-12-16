import {
  describe,
  expect,
  it,
} from 'vitest';

import { backupVolumeRefusal } from '../../lib/backup-volume-refusal.js';

/**
 * Tests - Lib - Backup Volume Refusal - Backup Volume Refusal.
 *
 * Checks the words the server and the mock dashboard both use to refuse a
 * Backup volumes path, including a saved path the container no longer mounts.
 *
 * @since 1.3.0
 */
describe('backupVolumeRefusal', () => {
  it('refuses a path that is not mounted, cannot be backed up, or is no longer mounted', () => {
    expect(backupVolumeRefusal('immich-server', '/nowhere', undefined)).toBe('/nowhere isn\'t mounted on immich-server.');

    expect(backupVolumeRefusal('immich-server', '/old-data', {
      eligible: false,
      reason: 'No longer mounted',
    })).toBe('/old-data can\'t be backed up: no longer mounted.');

    expect(backupVolumeRefusal('immich-server', '/seed', {
      eligible: false,
      reason: 'Read-only',
    })).toBe('/seed can\'t be backed up: read-only.');

    expect(backupVolumeRefusal('db', '/data', {
      eligible: false,
      reason: 'Docker reports an unknown mount type',
    })).toBe('/data can\'t be backed up: Docker reports an unknown mount type.');

    expect(backupVolumeRefusal('db', '/data', {
      eligible: false,
      reason: undefined,
    })).toBe('/data can\'t be backed up: Outpost can\'t back it up.');

    expect(backupVolumeRefusal('immich-server', '/usr/src/app/upload', {
      eligible: true,
      reason: undefined,
    })).toBeUndefined();

    return;
  });

  return;
});
