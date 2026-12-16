import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

import type { Web_Api_Registry } from '../../web/api.d.ts';

/**
 * Registries Section - API Mocks.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_ApiMocks_GetRegistries = Mock<() => Promise<Web_Api_Registry[]>>;

export type Tests_Web_RegistriesSection_ApiMocks_RemoveRegistry = Mock<(registryId: string) => Promise<void>>;

export type Tests_Web_RegistriesSection_ApiMocks = {
  getRegistries: Tests_Web_RegistriesSection_ApiMocks_GetRegistries;
  removeRegistry: Tests_Web_RegistriesSection_ApiMocks_RemoveRegistry;
};

/**
 * Registries Section - Button Named.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_ButtonNamed_Label = string;

export type Tests_Web_RegistriesSection_ButtonNamed_Returns = HTMLButtonElement;

export type Tests_Web_RegistriesSection_ButtonNamed_Button = HTMLButtonElement | undefined;

/**
 * Registries Section - Happy DOM.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_HappyDom = typeof import('happy-dom');

/**
 * Registries Section - Happy Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_HappyWindow = Window;

/**
 * Registries Section - Page Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_PageWindow = Window;

/**
 * Registries Section - Registries Section - Focuses The Section Heading After A Remove.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Host = HTMLDivElement;

export type Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Root = Root;

export type Tests_Web_RegistriesSection_RegistriesSection_FocusesTheSectionHeadingAfterARemove_Focused = Element | null;

/**
 * Registries Section - Registry.
 *
 * @since 1.3.0
 */
export type Tests_Web_RegistriesSection_Registry = Web_Api_Registry;
