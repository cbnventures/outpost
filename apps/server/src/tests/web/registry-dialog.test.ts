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

import { ApiError } from '@/web/api.ts';
import { RegistryDialog } from '@/web/registry-dialog.tsx';

import type {
  Tests_Web_RegistryDialog_ApiMocks,
  Tests_Web_RegistryDialog_HappyDom,
  Tests_Web_RegistryDialog_HappyWindow,
  Tests_Web_RegistryDialog_MountedRoots,
  Tests_Web_RegistryDialog_PageWindow,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Form,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Host,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_HostInput,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Inputs,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_PasswordInput,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Root,
  Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_UsernameInput,
  Tests_Web_RegistryDialog_TypeField_Descriptor,
  Tests_Web_RegistryDialog_TypeField_Input,
  Tests_Web_RegistryDialog_TypeField_Returns,
  Tests_Web_RegistryDialog_TypeField_Setter,
  Tests_Web_RegistryDialog_TypeField_Value,
} from '@/types/tests/web/registry-dialog.test.d.ts';

/**
 * Registry Dialog - Happy Window.
 *
 * The in-memory browser page the tests render into.
 *
 * @since 1.3.0
 */
const happyWindow: Tests_Web_RegistryDialog_HappyWindow = await vi.hoisted(async () => {
  const happyDom: Tests_Web_RegistryDialog_HappyDom = await import('happy-dom');
  const pageWindow: Tests_Web_RegistryDialog_PageWindow = new happyDom.Window();

  vi.stubGlobal('window', pageWindow);

  vi.stubGlobal('document', pageWindow.document);

  vi.stubGlobal('HTMLElement', pageWindow.HTMLElement);

  vi.stubGlobal('HTMLInputElement', pageWindow.HTMLInputElement);

  vi.stubGlobal('Event', pageWindow.Event);

  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  return pageWindow;
});

/**
 * Registry Dialog - API Mocks.
 *
 * Stubs registry creation so tests can reject with field-level API issues.
 *
 * @since 1.3.0
 */
const apiMocks: Tests_Web_RegistryDialog_ApiMocks = vi.hoisted(() => ({
  createRegistry: vi.fn(),
}));

vi.mock('@/web/api.ts', async (importOriginal) => ({
  ...(await importOriginal<object>()),
  createRegistry: apiMocks['createRegistry'],
}));

vi.mock('@/web/toast.ts', () => ({
  showToast: vi.fn(),
}));

/**
 * Registry Dialog - Mounted Roots.
 *
 * Tracks mounted React roots so each test cleans up cleanly.
 *
 * @since 1.3.0
 */
const mountedRoots: Tests_Web_RegistryDialog_MountedRoots = [];

/**
 * Registry Dialog - Type Field.
 *
 * Updates a controlled input value the way a browser does.
 *
 * @param {Tests_Web_RegistryDialog_TypeField_Input} input - Input.
 * @param {Tests_Web_RegistryDialog_TypeField_Value} value - Value.
 *
 * @returns {Tests_Web_RegistryDialog_TypeField_Returns}
 *
 * @since 1.3.0
 */
const typeField = (input: Tests_Web_RegistryDialog_TypeField_Input, value: Tests_Web_RegistryDialog_TypeField_Value): Tests_Web_RegistryDialog_TypeField_Returns => {
  const descriptor: Tests_Web_RegistryDialog_TypeField_Descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

  if (descriptor === undefined || descriptor['set'] === undefined) {
    throw new Error('Input fields have no value setter.');
  }

  const setter: Tests_Web_RegistryDialog_TypeField_Setter = descriptor['set'];

  act(() => {
    setter.call(input, value);

    input.dispatchEvent(new Event('input', { bubbles: true }));

    return;
  });

  return;
};

/**
 * Registry Dialog - Registry Dialog.
 *
 * Verifies that a refused Add registry save focuses and selects the first
 * field with a problem (Registry, then Username, then Password).
 *
 * @since 1.3.0
 */
describe('RegistryDialog', () => {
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

  it('focuses and selects the first field with a problem when save is refused', async () => {
    const host: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Host = document.createElement('div');

    document.body.append(host);

    const root: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Root = createRoot(host);

    mountedRoots.push(root);

    act(() => {
      root.render(createElement(RegistryDialog, {
        onClose: vi.fn(),
        onSaved: vi.fn(),
        open: true,
        registry: null,
      }));

      return;
    });

    const inputs: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Inputs = [...document.querySelectorAll<HTMLInputElement>('input')];
    const hostInput: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_HostInput = inputs[0];
    const usernameInput: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_UsernameInput = inputs[1];
    const passwordInput: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_PasswordInput = inputs[2];

    if (
      hostInput === undefined
      || usernameInput === undefined
      || passwordInput === undefined
    ) {
      throw new Error('Expected three inputs.');
    }

    typeField(hostInput, 'ghcr.io');

    typeField(usernameInput, 'alice');

    typeField(passwordInput, 'secret');

    const form: Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Form = hostInput.closest('form');

    if (form === null) {
      throw new Error('Expected form.');
    }

    apiMocks['createRegistry'].mockRejectedValueOnce(new ApiError('Fix the highlighted fields.', 'validation_error', 400, [
      {
        field: 'username',
        message: 'Username is invalid.',
        path: ['username'],
      },
      {
        field: 'password',
        message: 'Password is invalid.',
        path: ['password'],
      },
    ]));

    await act(async () => {
      form.dispatchEvent(new Event('submit', {
        bubbles: true,
        cancelable: true,
      }));

      return;
    });

    expect(document.activeElement).toBe(usernameInput);

    expect(usernameInput.selectionStart).toBe(0);

    expect(usernameInput.selectionEnd).toBe('alice'.length);

    apiMocks['createRegistry'].mockRejectedValueOnce(new ApiError('Fix the highlighted fields.', 'validation_error', 400, [{
      field: 'password',
      message: 'Password is rejected.',
      path: ['password'],
    }]));

    await act(async () => {
      form.dispatchEvent(new Event('submit', {
        bubbles: true,
        cancelable: true,
      }));

      return;
    });

    expect(document.activeElement).toBe(passwordInput);

    expect(passwordInput.selectionStart).toBe(0);

    expect(passwordInput.selectionEnd).toBe('secret'.length);

    return;
  });

  return;
});
