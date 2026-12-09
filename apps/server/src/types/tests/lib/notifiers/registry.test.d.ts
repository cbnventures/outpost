import type {
  Lib_Notifications_Service,
  Lib_Notifications_Target,
} from '../../../lib/notifications.d.ts';

/**
 * Tests - Lib - Notifiers - Registry.
 *
 * @since 1.2.4
 */
export type Tests_Lib_Notifiers_Registry_Adapter = (abstract new (...args: never[]) => unknown) & {
  validate: (key: string, value: string) => boolean;
};

export type Tests_Lib_Notifiers_Registry_HttpCase = {
  adapter: Tests_Lib_Notifiers_Registry_Adapter;
  service: Lib_Notifications_Service;
};

export type Tests_Lib_Notifiers_Registry_HttpCases = Tests_Lib_Notifiers_Registry_HttpCase[];

export type Tests_Lib_Notifiers_Registry_CreateTarget_Service = Lib_Notifications_Service;

export type Tests_Lib_Notifiers_Registry_CreateTarget_Returns = Lib_Notifications_Target;

/**
 * Tests - Lib - Notifiers - Registry.
 *
 * @since 1.2.4
 */
export type Tests_Lib_Notifiers_Registry_NotifierRegistry_RejectsFieldsForAServiceItDoesNotKnow_UnknownService = Lib_Notifications_Service;
