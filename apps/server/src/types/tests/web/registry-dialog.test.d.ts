import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

/**
 * Registry Dialog - API Mocks.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_ApiMocks = {
  createRegistry: Mock;
};

/**
 * Registry Dialog - Happy DOM.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_HappyDom = typeof import('happy-dom');

/**
 * Registry Dialog - Happy Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_HappyWindow = Window;

/**
 * Registry Dialog - Mounted Roots.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_MountedRoots = Root[];

/**
 * Registry Dialog - Page Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_PageWindow = Window;

/**
 * Registry Dialog - Registry Dialog - Focuses And Selects The First Field With A Problem When Save Is Refused.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Host = HTMLDivElement;

export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Root = Root;

export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Inputs = HTMLInputElement[];

export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_HostInput = HTMLInputElement | undefined;

export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_UsernameInput = HTMLInputElement | undefined;

export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_PasswordInput = HTMLInputElement | undefined;

export type Tests_Web_RegistryDialog_RegistryDialog_FocusesAndSelectsTheFirstFieldWithAProblemWhenSaveIsRefused_Form = HTMLFormElement | null;

/**
 * Registry Dialog - Type Field.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistryDialog_TypeField_Input = HTMLInputElement;

export type Tests_Web_RegistryDialog_TypeField_Value = string;

export type Tests_Web_RegistryDialog_TypeField_Returns = void;

export type Tests_Web_RegistryDialog_TypeField_Descriptor = PropertyDescriptor | undefined;

export type Tests_Web_RegistryDialog_TypeField_Setter = (value: string) => void;
