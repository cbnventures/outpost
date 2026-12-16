import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

/**
 * Token Dialog - Happy DOM.
 *
 * @since 1.3.0
 */
export type Tests_Web_TokenDialog_HappyDom = typeof import('happy-dom');

/**
 * Token Dialog - Happy Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_TokenDialog_HappyWindow = Window;

/**
 * Token Dialog - Mounted Roots.
 *
 * @since 1.3.0
 */
export type Tests_Web_TokenDialog_MountedRoots = Root[];

/**
 * Token Dialog - Page Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_TokenDialog_PageWindow = Window;

/**
 * Token Dialog - Token Dialog - Focuses The Copy Token Button After Creating A Token.
 *
 * @since 1.3.0
 */
export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Host = HTMLDivElement;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Root = Root;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_OnCreate = Mock;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_NameInput = HTMLInputElement | null;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Descriptor = PropertyDescriptor | undefined;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Setter = (value: string) => void;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Form = HTMLFormElement | null;

export type Tests_Web_TokenDialog_TokenDialog_FocusesTheCopyTokenButtonAfterCreatingAToken_Focused = Element | null;
