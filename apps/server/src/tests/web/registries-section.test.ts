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

import { RegistriesSection } from '@/web/registries-section.tsx';

import type {
  Tests_Web_RegistriesSection_ApiMocks,
  Tests_Web_RegistriesSection_ButtonNamed_Button,
  Tests_Web_RegistriesSection_ButtonNamed_Label,
  Tests_Web_RegistriesSection_ButtonNamed_Returns,
  Tests_Web_RegistriesSection_HappyDom,
  Tests_Web_RegistriesSection_HappyWindow,
  Tests_Web_RegistriesSection_PageWindow,
  Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Focused,
  Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Host,
  Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Root,
  Tests_Web_RegistriesSection_Registry,
} from '@/types/tests/web/registries-section.test.d.ts';

/**
 * Registries Section - Happy Window.
 *
 * The in-memory browser page the test renders into. React DOM checks for a
 * page once, as it loads, so this runs before the imports above.
 *
 * @since 1.3.0
 */
const happyWindow: Tests_Web_RegistriesSection_HappyWindow = await vi.hoisted(async () => {
  const happyDom: Tests_Web_RegistriesSection_HappyDom = await import('happy-dom');
  const pageWindow: Tests_Web_RegistriesSection_PageWindow = new happyDom.Window();

  vi.stubGlobal('window', pageWindow);

  vi.stubGlobal('document', pageWindow.document);

  vi.stubGlobal('HTMLElement', pageWindow.HTMLElement);

  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  return pageWindow;
});

/**
 * Registries Section - Registry.
 *
 * One saved registry sign-in, the only row on the page, so removing it also
 * removes the Remove button that opened the confirm dialog.
 *
 * @since 1.3.0
 */
const registry: Tests_Web_RegistriesSection_Registry = {
  createdAt: '2026-12-01T12:00:00.000Z',
  id: 'reg-0123456789abcdef',
  passwordMissing: false,
  registry: 'ghcr.io',
  updatedAt: '2026-12-01T12:00:00.000Z',
  username: 'outpost',
};

/**
 * Registries Section - API Mocks.
 *
 * Lists the saved sign-in until it is removed, then an empty list, like the
 * server does.
 *
 * @since 1.3.0
 */
const apiMocks: Tests_Web_RegistriesSection_ApiMocks = vi.hoisted(() => ({
  getRegistries: vi.fn(),
  removeRegistry: vi.fn(),
}));

vi.mock('@/web/api.ts', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  getRegistries: apiMocks['getRegistries'],
  removeRegistry: apiMocks['removeRegistry'],
}));

vi.mock('@/web/toast.ts', () => ({
  showToast: vi.fn(),
}));

/**
 * Registries Section - Button Named.
 *
 * Finds a rendered button by its visible text, so the test can press it like
 * a person would.
 *
 * @param {Tests_Web_RegistriesSection_ButtonNamed_Label} label - Label.
 *
 * @returns {Tests_Web_RegistriesSection_ButtonNamed_Returns}
 *
 * @since 1.3.0
 */
const buttonNamed = (label: Tests_Web_RegistriesSection_ButtonNamed_Label): Tests_Web_RegistriesSection_ButtonNamed_Returns => {
  const button: Tests_Web_RegistriesSection_ButtonNamed_Button = [...document.querySelectorAll<HTMLButtonElement>('button')].findLast((candidate) => candidate.textContent === label);

  if (button === undefined) {
    throw new Error(`No button named "${label}".`);
  }

  return button;
};

/**
 * Registries Section - Registries Section.
 *
 * Checks where focus goes after a sign-in is removed: the Remove button that
 * opened the dialog is gone, so focus lands on the section heading.
 *
 * @since 1.3.0
 */
describe('RegistriesSection', () => {
  afterAll(async () => {
    await happyWindow.happyDOM.close();

    vi.unstubAllGlobals();

    return;
  });

  it('focuses the section heading after a remove', async () => {
    const host: Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Host = document.createElement('div');

    document.body.append(host);

    const root: Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Root = createRoot(host);

    apiMocks['getRegistries'].mockResolvedValueOnce([registry]).mockResolvedValue([]);

    apiMocks['removeRegistry'].mockResolvedValue(undefined);

    await act(async () => {
      root.render(createElement(RegistriesSection));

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

    expect(apiMocks['removeRegistry']).toHaveBeenCalledWith('reg-0123456789abcdef');

    const focused: Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Focused = document.activeElement;

    if (focused === null) {
      throw new Error('Nothing has focus.');
    }

    expect(focused.textContent).toBe('Private registries');

    act(() => {
      root.unmount();

      return;
    });

    return;
  });

  return;
});
