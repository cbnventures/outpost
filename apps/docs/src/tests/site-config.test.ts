import { describe, expect, it } from 'vitest';

import config from '../../docusaurus.config.js';

/**
 * Tests - Site Config - Cookie Gate.
 *
 * Verifies the Nova preset configures the CookieGate banner alongside
 * consent-gated analytics trackers.
 *
 * @since 0.20.0
 */
describe('CookieGate', () => {
  it('configures CookieGate and preserves analytics trackers', () => {
    expect(config['presets']).toEqual([[
      '@cbnventures/docusaurus-preset-nova',
      expect.objectContaining({
        cookieGate: {
          endpoint: 'https://crumbs.cbnventures.io',
          bannerId: 'outpost',
          privacyPolicy: {
            path: 'src/pages/website-privacy.mdx',
            title: 'Website Privacy Addendum',
            lastUpdated: '2026-12-22',
          },
        },
        analytics: {
          googleAnalytics: {
            measurementId: 'G-VJ3P7P2QC7',
          },
          metaPixel: {
            pixelId: '4702649570016630',
          },
          clarity: {
            projectId: 'zid26pm61c',
          },
        },
      }),
    ]]);

    return;
  });

  return;
});
