import type { Mock } from 'vitest';

import type {
  Web_Api_Container,
  Web_Api_Overview,
} from '../../web/api.d.ts';
import type { Web_Components_UpdateConfirmationDialog_Props } from '../../web/components.d.ts';

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Container = Web_Api_Container;

export type Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_RendersAnAccessibleActionsHeader_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Containers = Web_Api_Container[];

export type Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_UsesResultNeutralCheckedLabels_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Container = Web_Api_Container;

export type Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Overview = Web_Api_Overview;

export type Tests_Web_ContainersView_ContainersView_UsesTheShortResultSummary_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_ImageName_WrapsOnlyAfterImageDelimiters_Html = string;

/**
 * Containers View.
 *
 * @since 1.1.0
 */
export type Tests_Web_ContainersView_UpdateConfirmationDialog_Container = Web_Api_Container;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_Html = string;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_OnCancel = Mock<Web_Components_UpdateConfirmationDialog_Props['onCancel']>;

export type Tests_Web_ContainersView_UpdateConfirmationDialog_OnConfirm = Mock<Web_Components_UpdateConfirmationDialog_Props['onConfirm']>;
