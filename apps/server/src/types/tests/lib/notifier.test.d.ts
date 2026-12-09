import type {
  Mock,
  MockInstance,
} from 'vitest';

import type { Runner as Notifier } from '../../../lib/notifier.js';
import type { Runner as State } from '../../../lib/state.js';
import type { Lib_Notifier_Runner_Dependencies } from '../../lib/notifier.d.ts';

/**
 * Tests - Lib - Notifier.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Notifier_DataDirectory = string | undefined;

export type Tests_Lib_Notifier_GetDataDirectory_Returns = string;

export type Tests_Lib_Notifier_Send = Mock<Lib_Notifier_Runner_Dependencies['send']>;

/**
 * Tests - Lib - Notifier - Update Reports And Alerts.
 *
 * @since 1.0.0
 */
export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsWhatAnUpdateCheckDidOncePerKindOfResult_State = State;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsWhatAnUpdateCheckDidOncePerKindOfResult_Send = Tests_Lib_Notifier_Send;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsWhatAnUpdateCheckDidOncePerKindOfResult_Notifier = Notifier;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsALockedAddressOncePerWindow_State = State;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsALockedAddressOncePerWindow_Send = Tests_Lib_Notifier_Send;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsALockedAddressOncePerWindow_Notifier = Notifier;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsSecretsALostKeyRemoved_State = State;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsSecretsALostKeyRemoved_Send = Tests_Lib_Notifier_Send;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_ReportsSecretsALostKeyRemoved_Notifier = Notifier;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_StopsDestinationLookupFailuresFromReachingCallers_State = State;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_StopsDestinationLookupFailuresFromReachingCallers_Lookup = MockInstance<State['getNotificationDeliveries']>;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_StopsDestinationLookupFailuresFromReachingCallers_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Lib_Notifier_UpdateReportsAndAlerts_StopsDestinationLookupFailuresFromReachingCallers_Notifier = Notifier;
