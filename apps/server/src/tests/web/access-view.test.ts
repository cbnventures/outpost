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

import { AccessView } from '@/web/access-view.tsx';

import type {
  Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Focused,
  Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Host,
  Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_OnRevokeToken,
  Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Root,
  Tests_Web_AccessView_ButtonNamed_Button,
  Tests_Web_AccessView_ButtonNamed_Label,
  Tests_Web_AccessView_ButtonNamed_Returns,
  Tests_Web_AccessView_HappyDom,
  Tests_Web_AccessView_HappyWindow,
  Tests_Web_AccessView_PageWindow,
  Tests_Web_AccessView_Token,
} from '@/types/tests/web/access-view.test.d.ts';

/**
 * Access View - Happy Window.
 *
 * The in-memory browser page the test renders into. React DOM checks for a
 * page once, as it loads, so this runs before the imports above.
 *
 * @since 1.3.0
 */
const happyWindow: Tests_Web_AccessView_HappyWindow = await vi.hoisted(async () => {
  const happyDom: Tests_Web_AccessView_HappyDom = await import('happy-dom');
  const pageWindow: Tests_Web_AccessView_PageWindow = new happyDom.Window();

  vi.stubGlobal('window', pageWindow);

  vi.stubGlobal('document', pageWindow.document);

  vi.stubGlobal('HTMLElement', pageWindow.HTMLElement);

  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  return pageWindow;
});

/**
 * Access View - Token.
 *
 * One saved token, the only row on the page, so revoking it removes the
 * Revoke button that opened the confirm dialog.
 *
 * @since 1.3.0
 */
const token: Tests_Web_AccessView_Token = {
  createdAt: '2026-12-01T12:00:00.000Z',
  expiresAt: null,
  id: 'tok-0123456789abcdef',
  lastUsedAt: null,
  name: 'CI deploy',
  scopes: ['status:read'],
};

vi.mock('@/web/toast.ts', () => ({
  showToast: vi.fn(),
}));

/**
 * Access View - Button Named.
 *
 * Finds a rendered button by its visible text, so the test can press it like
 * a person would.
 *
 * @param {Tests_Web_AccessView_ButtonNamed_Label} label - Label.
 *
 * @returns {Tests_Web_AccessView_ButtonNamed_Returns}
 *
 * @since 1.3.0
 */
const buttonNamed = (label: Tests_Web_AccessView_ButtonNamed_Label): Tests_Web_AccessView_ButtonNamed_Returns => {
  const button: Tests_Web_AccessView_ButtonNamed_Button = [...document.querySelectorAll<HTMLButtonElement>('button')].findLast((candidate) => candidate.textContent === label);

  if (button === undefined) {
    throw new Error(`No button named "${label}".`);
  }

  return button;
};

/**
 * Access View - Access View.
 *
 * Checks where focus goes after a token is revoked: the Revoke button that
 * opened the dialog is gone, so focus lands on the Tokens heading.
 *
 * @since 1.3.0
 */
describe('AccessView', () => {
  afterAll(async () => {
    await happyWindow.happyDOM.close();

    vi.unstubAllGlobals();

    return;
  });

  it('focuses the Tokens heading after a revoke', async () => {
    const host: Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Host = document.createElement('div');

    document.body.append(host);

    const root: Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Root = createRoot(host);
    const onRevokeToken: Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_OnRevokeToken = vi.fn().mockImplementation(async () => {
      root.render(createElement(AccessView, {
        onCreateToken: vi.fn(),
        onRevokeToken,
        onUpdateToken: vi.fn(),
        tokens: [],
      }));

      return;
    });

    await act(async () => {
      root.render(createElement(AccessView, {
        onCreateToken: vi.fn(),
        onRevokeToken,
        onUpdateToken: vi.fn(),
        tokens: [token],
      }));

      return;
    });

    await act(async () => {
      buttonNamed('Revoke').click();

      return;
    });

    await act(async () => {
      buttonNamed('Revoke').click();

      return;
    });

    expect(onRevokeToken).toHaveBeenCalledWith('tok-0123456789abcdef');

    const focused: Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Focused = document.activeElement;

    if (focused === null) {
      throw new Error('Nothing has focus.');
    }

    expect(focused.textContent).toBe('Tokens');

    act(() => {
      root.unmount();

      return;
    });

    return;
  });

  return;
});
