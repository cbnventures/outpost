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

import { ConfirmIdentityStep } from '@/web/confirm-identity-step.tsx';

import type {
  Tests_Web_ConfirmIdentityStep_ButtonNamed_Button,
  Tests_Web_ConfirmIdentityStep_ButtonNamed_Label,
  Tests_Web_ConfirmIdentityStep_ButtonNamed_Returns,
  Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_Error,
  Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_NotAllowed,
  Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_Password,
  Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Error,
  Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Form,
  Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Password,
  Tests_Web_ConfirmIdentityStep_HappyDom,
  Tests_Web_ConfirmIdentityStep_HappyWindow,
  Tests_Web_ConfirmIdentityStep_MountedRoots,
  Tests_Web_ConfirmIdentityStep_PageWindow,
  Tests_Web_ConfirmIdentityStep_PasswordField_Field,
  Tests_Web_ConfirmIdentityStep_PasswordField_Returns,
  Tests_Web_ConfirmIdentityStep_RenderStep_Host,
  Tests_Web_ConfirmIdentityStep_RenderStep_OnConfirm,
  Tests_Web_ConfirmIdentityStep_RenderStep_OnPasskey,
  Tests_Web_ConfirmIdentityStep_RenderStep_Returns,
  Tests_Web_ConfirmIdentityStep_RenderStep_Root,
  Tests_Web_ConfirmIdentityStep_TypePassword_Descriptor,
  Tests_Web_ConfirmIdentityStep_TypePassword_Returns,
  Tests_Web_ConfirmIdentityStep_TypePassword_Setter,
  Tests_Web_ConfirmIdentityStep_TypePassword_Value,
} from '@/types/tests/web/confirm-identity-step.test.d.ts';

/**
 * Confirm Identity Step - Happy Window.
 *
 * The in-memory browser page the tests render into. React DOM checks for a
 * page once, as it loads, to pick how it hears typing, so this runs first.
 *
 * @since 1.3.0
 */
const happyWindow: Tests_Web_ConfirmIdentityStep_HappyWindow = await vi.hoisted(async () => {
  const happyDom: Tests_Web_ConfirmIdentityStep_HappyDom = await import('happy-dom');
  const pageWindow: Tests_Web_ConfirmIdentityStep_PageWindow = new happyDom.Window();

  vi.stubGlobal('window', pageWindow);

  vi.stubGlobal('document', pageWindow.document);

  vi.stubGlobal('HTMLElement', pageWindow.HTMLElement);

  vi.stubGlobal('HTMLInputElement', pageWindow.HTMLInputElement);

  vi.stubGlobal('Event', pageWindow.Event);

  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

  return pageWindow;
});

/**
 * Confirm Identity Step - Mounted Roots.
 *
 * Holds the React roots the tests render into, so each one is unmounted after
 * its test and the next test starts on an empty page.
 *
 * @since 1.3.0
 */
const mountedRoots: Tests_Web_ConfirmIdentityStep_MountedRoots = [];

/**
 * Confirm Identity Step - Render Step.
 *
 * Renders the step with the given password and passkey ceremonies, which a
 * test makes refuse, like a wrong password or a closed passkey prompt.
 *
 * @param {Tests_Web_ConfirmIdentityStep_RenderStep_OnConfirm} onConfirm - On confirm.
 * @param {Tests_Web_ConfirmIdentityStep_RenderStep_OnPasskey} onPasskey - On passkey.
 *
 * @returns {Tests_Web_ConfirmIdentityStep_RenderStep_Returns}
 *
 * @since 1.3.0
 */
const renderStep = (onConfirm: Tests_Web_ConfirmIdentityStep_RenderStep_OnConfirm, onPasskey: Tests_Web_ConfirmIdentityStep_RenderStep_OnPasskey): Tests_Web_ConfirmIdentityStep_RenderStep_Returns => {
  const host: Tests_Web_ConfirmIdentityStep_RenderStep_Host = document.createElement('div');

  document.body.append(host);

  const root: Tests_Web_ConfirmIdentityStep_RenderStep_Root = createRoot(host);

  mountedRoots.push(root);

  act(() => {
    root.render(createElement(ConfirmIdentityStep, {
      authenticatorEnabled: false,
      description: 'Confirm it is you.',
      onBack: vi.fn(),
      onConfirm,
      onConfirmed: vi.fn(),
      onPasskey,
      passkeyAvailable: true,
    }));

    return;
  });

  return;
};

/**
 * Confirm Identity Step - Password Field.
 *
 * Finds the rendered Password field, so a test can type into it and check
 * where focus and the selection end up.
 *
 * @returns {Tests_Web_ConfirmIdentityStep_PasswordField_Returns}
 *
 * @since 1.3.0
 */
const passwordField = (): Tests_Web_ConfirmIdentityStep_PasswordField_Returns => {
  const field: Tests_Web_ConfirmIdentityStep_PasswordField_Field = document.querySelector<HTMLInputElement>('input[type="password"]');

  if (field === null) {
    throw new Error('No Password field.');
  }

  return field;
};

/**
 * Confirm Identity Step - Type Password.
 *
 * Types into the Password field the way a browser does, so React sees the new
 * value through its input event.
 *
 * @param {Tests_Web_ConfirmIdentityStep_TypePassword_Value} value - Value.
 *
 * @returns {Tests_Web_ConfirmIdentityStep_TypePassword_Returns}
 *
 * @since 1.3.0
 */
const typePassword = (value: Tests_Web_ConfirmIdentityStep_TypePassword_Value): Tests_Web_ConfirmIdentityStep_TypePassword_Returns => {
  const descriptor: Tests_Web_ConfirmIdentityStep_TypePassword_Descriptor = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');

  if (descriptor === undefined || descriptor['set'] === undefined) {
    throw new Error('Input fields have no value setter.');
  }

  const setter: Tests_Web_ConfirmIdentityStep_TypePassword_Setter = descriptor['set'];

  act(() => {
    setter.call(passwordField(), value);

    passwordField().dispatchEvent(new Event('input', { bubbles: true }));

    return;
  });

  return;
};

/**
 * Confirm Identity Step - Button Named.
 *
 * Finds a rendered button by its visible text, so a test can press it like a
 * person would.
 *
 * @param {Tests_Web_ConfirmIdentityStep_ButtonNamed_Label} label - Label.
 *
 * @returns {Tests_Web_ConfirmIdentityStep_ButtonNamed_Returns}
 *
 * @since 1.3.0
 */
const buttonNamed = (label: Tests_Web_ConfirmIdentityStep_ButtonNamed_Label): Tests_Web_ConfirmIdentityStep_ButtonNamed_Returns => {
  const button: Tests_Web_ConfirmIdentityStep_ButtonNamed_Button = [...document.querySelectorAll<HTMLButtonElement>('button')].find((candidate) => candidate.textContent === label);

  if (button === undefined) {
    throw new Error(`No button named "${label}".`);
  }

  return button;
};

/**
 * Confirm Identity Step - Confirm Identity Step.
 *
 * Checks that a refused password or passkey sends focus back to the Password
 * field with its text selected, and ties the error to the field.
 *
 * @since 1.3.0
 */
describe('ConfirmIdentityStep', () => {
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

  it('focuses and selects the password after a wrong password', async () => {
    renderStep(vi.fn<Tests_Web_ConfirmIdentityStep_RenderStep_OnConfirm>().mockRejectedValue(new Error('That password is incorrect.')), vi.fn<Tests_Web_ConfirmIdentityStep_RenderStep_OnPasskey>().mockResolvedValue('grant'));

    typePassword('wrong password');

    const form: Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Form = passwordField().closest('form');

    if (form === null) {
      throw new Error('The Password field is not in a form.');
    }

    await act(async () => {
      form.dispatchEvent(new Event('submit', {
        bubbles: true,
        cancelable: true,
      }));

      return;
    });

    const password: Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Password = passwordField();
    const error: Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Error = document.querySelector('[role="alert"]');

    if (error === null) {
      throw new Error('No error is shown.');
    }

    expect(error.textContent).toBe('That password is incorrect.');

    expect(password.value).toBe('wrong password');

    expect(document.activeElement).toBe(password);

    expect(password.selectionStart).toBe(0);

    expect(password.selectionEnd).toBe('wrong password'.length);

    expect(password.getAttribute('aria-invalid')).toBe('true');

    expect(password.getAttribute('aria-describedby')).toBe(error.id);

    return;
  });

  it('focuses and selects the password after a failed passkey', async () => {
    const notAllowed: Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_NotAllowed = new Error('The operation either timed out or was not allowed.');

    notAllowed.name = 'NotAllowedError';

    renderStep(vi.fn<Tests_Web_ConfirmIdentityStep_RenderStep_OnConfirm>().mockResolvedValue('grant'), vi.fn<Tests_Web_ConfirmIdentityStep_RenderStep_OnPasskey>().mockRejectedValue(notAllowed));

    typePassword('typed');

    await act(async () => {
      buttonNamed('Use a passkey instead').click();

      return;
    });

    const password: Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_Password = passwordField();
    const error: Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_Error = document.querySelector('[role="alert"]');

    if (error === null) {
      throw new Error('No error is shown.');
    }

    expect(error.textContent).toBe('The passkey wasn\'t used. Try again or enter your password.');

    expect(document.activeElement).toBe(password);

    expect(password.selectionEnd).toBe('typed'.length);

    expect(password.getAttribute('aria-invalid')).toBe('false');

    return;
  });

  return;
});
