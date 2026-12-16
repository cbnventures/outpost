import {
  act,
  createElement,
} from 'react';
import { createRoot } from 'react-dom/client';
import {
  afterAll,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { NotificationsView } from '@/web/notifications-view.tsx';

import type {
  Tests_Web_NotificationsView_ApiMocks,
  Tests_Web_NotificationsView_ButtonNamed_Button,
  Tests_Web_NotificationsView_ButtonNamed_Label,
  Tests_Web_NotificationsView_ButtonNamed_Returns,
  Tests_Web_NotificationsView_HappyDom,
  Tests_Web_NotificationsView_HappyWindow,
  Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Focused,
  Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Host,
  Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Root,
  Tests_Web_NotificationsView_PageWindow,
  Tests_Web_NotificationsView_Target,
} from '@/types/tests/web/notifications-view.test.d.ts';

/**
 * Notifications View - Happy Window.
 *
 * The in-memory browser page the test renders into. React DOM checks for a
 * page once, as it loads, so this runs before the imports above.
 *
 * @since 1.3.0
 */
const happyWindow: Tests_Web_NotificationsView_HappyWindow = await vi.hoisted(async () => {
  const happyDom: Tests_Web_NotificationsView_HappyDom = await import('happy-dom');
  const pageWindow: Tests_Web_NotificationsView_PageWindow = new happyDom.Window();

  vi.stubGlobal('window', pageWindow);

  vi.stubGlobal('document', pageWindow.document);

  vi.stubGlobal('HTMLElement', pageWindow.HTMLElement);

  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  return pageWindow;
});

/**
 * Notifications View - Target.
 *
 * One saved destination, the only row on the page, so removing it removes
 * the Remove button that opened the confirm dialog.
 *
 * @since 1.3.0
 */
const target: Tests_Web_NotificationsView_Target = {
  createdAt: '2026-12-01T12:00:00.000Z',
  events: ['update-failed'],
  id: 'ntf-0123456789abcdef',
  lastAttemptAt: null,
  lastError: null,
  lastErrorDetails: null,
  name: 'Phone',
  secrets: { token: true },
  secretsMissing: [],
  service: 'gotify',
  settings: { url: 'https://gotify.example.com' },
  updatedAt: '2026-12-01T12:00:00.000Z',
};

/**
 * Notifications View - API Mocks.
 *
 * Lists the saved destination until it is removed, then an empty list.
 *
 * @since 1.3.0
 */
const apiMocks: Tests_Web_NotificationsView_ApiMocks = vi.hoisted(() => ({
  getNotificationEvents: vi.fn(),
  getNotifications: vi.fn(),
  removeNotification: vi.fn(),
}));

vi.mock('@/web/api.ts', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getNotificationEvents: apiMocks['getNotificationEvents'],
  getNotifications: apiMocks['getNotifications'],
  removeNotification: apiMocks['removeNotification'],
}));

vi.mock('@/web/toast.ts', () => ({
  showToast: vi.fn(),
}));

/**
 * Notifications View - Button Named.
 *
 * Finds a rendered button by its visible text, so the test can press it like
 * a person would.
 *
 * @param {Tests_Web_NotificationsView_ButtonNamed_Label} label - Label.
 *
 * @returns {Tests_Web_NotificationsView_ButtonNamed_Returns}
 *
 * @since 1.3.0
 */
const buttonNamed = (label: Tests_Web_NotificationsView_ButtonNamed_Label): Tests_Web_NotificationsView_ButtonNamed_Returns => {
  const button: Tests_Web_NotificationsView_ButtonNamed_Button = [...document.querySelectorAll<HTMLButtonElement>('button')].findLast((candidate) => candidate.textContent === label);

  if (button === undefined) {
    throw new Error(`No button named "${label}".`);
  }

  return button;
};

/**
 * Notifications View - Notifications View.
 *
 * Checks where focus goes after a destination is removed: the Remove button
 * that opened the dialog is gone, so focus lands on the Destinations heading.
 *
 * @since 1.3.0
 */
describe('NotificationsView', () => {
  afterAll(async () => {
    await happyWindow.happyDOM.close();

    vi.unstubAllGlobals();

    return;
  });

  it('focuses the Destinations heading after a remove', async () => {
    const host: Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Host = document.createElement('div');

    document.body.append(host);

    const root: Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Root = createRoot(host);

    apiMocks['getNotifications'].mockResolvedValueOnce([target]).mockResolvedValue([]);

    apiMocks['getNotificationEvents'].mockResolvedValue([]);

    apiMocks['removeNotification'].mockResolvedValue(undefined);

    await act(async () => {
      root.render(createElement(NotificationsView, {
        interpreter: 'server',
      }));

      return;
    });

    await act(async () => {
      buttonNamed('Remove').click();

      return;
    });

    await act(async () => {
      buttonNamed('Remove').click();

      return;
    });

    expect(apiMocks['removeNotification']).toHaveBeenCalledWith('ntf-0123456789abcdef');

    const focused: Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Focused = document.activeElement;

    if (focused === null) {
      throw new Error('Nothing has focus.');
    }

    expect(focused.textContent).toBe('Destinations');

    act(() => {
      root.unmount();

      return;
    });

    return;
  });

  return;
});
