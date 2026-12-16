import type { Window } from 'happy-dom';
import type { Root } from 'react-dom/client';
import type { Mock } from 'vitest';

import type { Web_Notifications_Target } from '@/types/web/notifications.d.ts';

/**
 * Notifications View - API Mocks.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_ApiMocks = {
  getNotificationEvents: Mock;
  getNotifications: Mock;
  removeNotification: Mock;
};

/**
 * Notifications View - Button Named.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_ButtonNamed_Label = string;

export type Tests_Web_NotificationsView_ButtonNamed_Returns = HTMLButtonElement;

export type Tests_Web_NotificationsView_ButtonNamed_Button = HTMLButtonElement | undefined;

/**
 * Notifications View - Happy DOM.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_HappyDom = typeof import('happy-dom');

/**
 * Notifications View - Happy Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_HappyWindow = Window;

/**
 * Notifications View - Notifications View - Focuses The Destinations Heading After A Remove.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Host = HTMLDivElement;

export type Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Root = Root;

export type Tests_Web_NotificationsView_NotificationsView_FocusesTheDestinationsHeadingAfterARemove_Focused = Element | null;

/**
 * Notifications View - Page Window.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_PageWindow = Window;

/**
 * Notifications View - Target.
 *
 * @since 1.3.0
 */
export type Tests_Web_NotificationsView_Target = Web_Notifications_Target;
