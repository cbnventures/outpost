import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';

import type { Web_BackupComponents_ConfirmIdentityStep_Props } from '../../web/backup-components.d.ts';

/**
 * Confirm Identity Step - Button Named.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_ButtonNamed_Label = string;

export type Tests_Web_ConfirmIdentityStep_ButtonNamed_Returns = HTMLButtonElement;

export type Tests_Web_ConfirmIdentityStep_ButtonNamed_Button = HTMLButtonElement | undefined;

/**
 * Confirm Identity Step - Confirm Identity Step - Focuses And Selects The Password After A Failed Passkey.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_NotAllowed = Error;

export type Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_Password = HTMLInputElement;

export type Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAFailedPasskey_Error = Element | null;

/**
 * Confirm Identity Step - Confirm Identity Step - Focuses And Selects The Password After A Wrong Password.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Form = HTMLFormElement | null;

export type Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Password = HTMLInputElement;

export type Tests_Web_ConfirmIdentityStep_ConfirmIdentityStep_FocusesAndSelectsThePasswordAfterAWrongPassword_Error = Element | null;

/**
 * Confirm Identity Step - Happy DOM.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_HappyDom = typeof import('happy-dom');

/**
 * Confirm Identity Step - Happy Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_HappyWindow = Window;

/**
 * Confirm Identity Step - Mounted Roots.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_MountedRoots = Root[];

/**
 * Confirm Identity Step - Page Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_PageWindow = Window;

/**
 * Confirm Identity Step - Password Field.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_PasswordField_Returns = HTMLInputElement;

export type Tests_Web_ConfirmIdentityStep_PasswordField_Field = HTMLInputElement | null;

/**
 * Confirm Identity Step - Render Step.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_RenderStep_OnConfirm = Web_BackupComponents_ConfirmIdentityStep_Props['onConfirm'];

export type Tests_Web_ConfirmIdentityStep_RenderStep_OnPasskey = Web_BackupComponents_ConfirmIdentityStep_Props['onPasskey'];

export type Tests_Web_ConfirmIdentityStep_RenderStep_Returns = void;

export type Tests_Web_ConfirmIdentityStep_RenderStep_Host = HTMLDivElement;

export type Tests_Web_ConfirmIdentityStep_RenderStep_Root = Root;

/**
 * Confirm Identity Step - Type Password.
 *
 * @since 1.3.0
 */
export type Tests_Web_ConfirmIdentityStep_TypePassword_Value = string;

export type Tests_Web_ConfirmIdentityStep_TypePassword_Returns = void;

export type Tests_Web_ConfirmIdentityStep_TypePassword_Descriptor = PropertyDescriptor | undefined;

export type Tests_Web_ConfirmIdentityStep_TypePassword_Setter = (value: string) => void;
