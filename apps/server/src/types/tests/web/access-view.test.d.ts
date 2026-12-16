import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

import type { Web_Api_Token } from '@/types/web/api.d.ts';

/**
 * Access View - Access View - Focuses The Tokens Heading After A Revoke.
 *
 * @since 1.3.0
 */
export type Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Host = HTMLDivElement;

export type Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Root = Root;

export type Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_OnRevokeToken = Mock<(id: string) => Promise<void>>;

export type Tests_Web_AccessView_AccessView_FocusesTheTokensHeadingAfterARevoke_Focused = Element | null;

/**
 * Access View - Button Named.
 *
 * @since 1.3.0
 */
export type Tests_Web_AccessView_ButtonNamed_Label = string;

export type Tests_Web_AccessView_ButtonNamed_Returns = HTMLButtonElement;

export type Tests_Web_AccessView_ButtonNamed_Button = HTMLButtonElement | undefined;

/**
 * Access View - Happy DOM.
 *
 * @since 1.3.0
 */
export type Tests_Web_AccessView_HappyDom = typeof import('happy-dom');

/**
 * Access View - Happy Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_AccessView_HappyWindow = Window;

/**
 * Access View - Page Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_AccessView_PageWindow = Window;

/**
 * Access View - Token.
 *
 * @since 1.3.0
 */
export type Tests_Web_AccessView_Token = Web_Api_Token;
