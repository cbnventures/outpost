import {
  act,
  createElement,
} from 'react';
import { createRoot } from 'react-dom/client';
import {
  afterAll,
  afterEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';

import { TokenDialog } from '@/web/token-dialog.tsx';

import type {
  Tests_Web_TokenDialog_HappyDom,
  Tests_Web_TokenDialog_HappyWindow,
  Tests_Web_TokenDialog_MountedRoots,
  Tests_Web_TokenDialog_PageWindow,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Descriptor,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Focused,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Form,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Host,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_NameInput,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_OnCreate,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Root,
  Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Setter,
} from '@/types/tests/web/token-dialog.test.d.ts';

/**
 * Token Dialog - Happy Window.
 *
 * The in-memory browser page the tests render into.
 *
 * @since 1.3.0
 */
const happyWindow: Tests_Web_TokenDialog_HappyWindow = await vi.hoisted(async () => {
  const happyDom: Tests_Web_TokenDialog_HappyDom = await import('happy-dom');
  const pageWindow: Tests_Web_TokenDialog_PageWindow = new happyDom.Window();

  vi.stubGlobal('window', pageWindow);

  vi.stubGlobal('document', pageWindow.document);

  vi.stubGlobal('HTMLElement', pageWindow.HTMLElement);

  vi.stubGlobal('HTMLInputElement', pageWindow.HTMLInputElement);

  vi.stubGlobal('Event', pageWindow.Event);

  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  return pageWindow;
});

/**
 * Token Dialog - Mounted Roots.
 *
 * Tracks mounted React roots so each test cleans up cleanly.
 *
 * @since 1.3.0
 */
const mountedRoots: Tests_Web_TokenDialog_MountedRoots = [];

vi.mock('@/web/toast.ts', () => ({
  showToast: vi.fn(),
}));

/**
 * Token Dialog - Token Dialog.
 *
 * Verifies that transitioning to the created-token view focuses the Copy token
 * button instead of Done.
 *
 * @since 1.3.0
 */
describe('TokenDialog', () => {
  afterEach(() => {
    for (const root of mountedRoots.splice(0)) {
      act(() => {
        root.unmount();

        return;
      });
    }

    document.body.replaceChildren();

    return;
  });

  afterAll(async () => {
    await happyWindow.happyDOM.close();

    vi.unstubAllGlobals();

    return;
  });

  it('focuses the Copy token button after creating a token', async () => {
    const host: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Host = document.createElement('div');

    document.body.append(host);

    const root: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Root = createRoot(host);

    mountedRoots.push(root);

    const onCreate: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_OnCreate = vi.fn().mockResolvedValue({
      plaintext: 'outpost_secret_token_value',
      token: {
        createdAt: '2026-12-01T12:00:00.000Z',
        expiresAt: null,
        id: 'tok-0123456789abcdef',
        lastUsedAt: null,
        name: 'CI deploy',
        scopes: ['status:read'],
      },
    });

    act(() => {
      root.render(createElement(TokenDialog, {
        onClose: vi.fn(),
        onCreate,
        onUpdate: vi.fn(),
        open: true,
        token: null,
      }));

      return;
    });

    const nameInput: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_NameInput = document.querySelector<HTMLInputElement>('input:not([type="checkbox"])');

    if (nameInput === null) {
      throw new Error('No Name input.');
    }

    const descriptor: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

    if (descriptor === undefined || descriptor['set'] === undefined) {
      throw new Error('Input fields have no value setter.');
    }

    const setter: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Setter = descriptor['set'];

    act(() => {
      setter.call(nameInput, 'CI deploy');

      nameInput.dispatchEvent(new Event('input', { bubbles: true }));

      return;
    });

    const form: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Form = nameInput.closest('form');

    if (form === null) {
      throw new Error('No form.');
    }

    await act(async () => {
      form.dispatchEvent(new Event('submit', {
        bubbles: true,
        cancelable: true,
      }));

      return;
    });

    const focused: Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Focused = document.activeElement;

    if (focused === null) {
      throw new Error('Nothing has focus.');
    }

    expect(focused.getAttribute('aria-label')).toBe('Copy token');

    return;
  });

  return;
});
