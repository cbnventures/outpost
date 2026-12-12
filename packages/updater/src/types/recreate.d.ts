import type {
  Shared_ContainerConfig,
  Shared_ContainerInspect,
  Shared_CreatePlan,
  Shared_Dependencies,
  Shared_Engine,
  Shared_Options,
  Shared_ResultStatus,
} from './shared.d.ts';

/**
 * Recreate.
 *
 * @since 1.2.6
 */
export type Recreate_MaxHealthLogOutputLength = number;

/**
 * Recreate - Format Health Log Diagnostic.
 *
 * @since 1.2.6
 */
export type Recreate_FormatHealthLogDiagnostic_Health = Shared_ContainerInspect['State']['Health'];

export type Recreate_FormatHealthLogDiagnostic_Detail = string;

export type Recreate_FormatHealthLogDiagnostic_LogText = string;

export type Recreate_FormatHealthLogDiagnostic_Diagnostic = {
  detail?: Recreate_FormatHealthLogDiagnostic_Detail;
  log?: Recreate_FormatHealthLogDiagnostic_LogText;
};

export type Recreate_FormatHealthLogDiagnostic_Returns = Recreate_FormatHealthLogDiagnostic_Diagnostic | undefined;

export type Recreate_FormatHealthLogDiagnostic_Log = NonNullable<NonNullable<Shared_ContainerInspect['State']['Health']>['Log']>;

export type Recreate_FormatHealthLogDiagnostic_LastEntry = Recreate_FormatHealthLogDiagnostic_Log[number] | undefined;

export type Recreate_FormatHealthLogDiagnostic_ExitCode = number | undefined;

export type Recreate_FormatHealthLogDiagnostic_RawOutput = string | undefined;

export type Recreate_FormatHealthLogDiagnostic_NormalizedOutput = string;

export type Recreate_FormatHealthLogDiagnostic_CappedOutput = string;

/**
 * Recreate - Sanitize Health Log Output.
 *
 * @since 1.2.6
 */
export type Recreate_SanitizeHealthLogOutput_RawOutput = string;

export type Recreate_SanitizeHealthLogOutput_Returns = string;

export type Recreate_SanitizeHealthLogOutput_Cleaned = string;

export type Recreate_SanitizeHealthLogOutput_Index = number;

export type Recreate_SanitizeHealthLogOutput_Code = number;

export type Recreate_SanitizeHealthLogOutput_OscCode = number;

export type Recreate_SanitizeHealthLogOutput_PendingSpace = boolean;

export type Recreate_SanitizeHealthLogOutput_IsCsi = boolean;

export type Recreate_SanitizeHealthLogOutput_IsOsc = boolean;

export type Recreate_SanitizeHealthLogOutput_IsControlOrSpace = boolean;

/**
 * Recreate - Recreate Container.
 *
 * @since 0.0.1
 */
export type Recreate_RecreateContainer_Container = Shared_ContainerInspect;

export type Recreate_RecreateContainer_ImageConfig = Shared_ContainerConfig | undefined;

export type Recreate_RecreateContainer_Reference = string;

export type Recreate_RecreateContainer_Options = Pick<Shared_Options, 'stopTimeoutSeconds' | 'healthTimeoutSeconds' | 'settleSeconds'>;

export type Recreate_RecreateContainer_Dependencies = Pick<Shared_Dependencies, 'engine' | 'sleep' | 'now' | 'logWarn'>;

export type Recreate_RecreateContainer_Rollback = boolean;

export type Recreate_RecreateContainer_Outcome_Status = Shared_ResultStatus;

export type Recreate_RecreateContainer_Outcome_Detail = string;

export type Recreate_RecreateContainer_Outcome_Summary = string | undefined;

export type Recreate_RecreateContainer_Outcome = {
  status: Recreate_RecreateContainer_Outcome_Status;
  detail: Recreate_RecreateContainer_Outcome_Detail;
  summary?: Recreate_RecreateContainer_Outcome_Summary;
};

export type Recreate_RecreateContainer_Returns = Promise<Recreate_RecreateContainer_Outcome>;

export type Recreate_RecreateContainer_Engine = Shared_Engine;

export type Recreate_RecreateContainer_Plan = Shared_CreatePlan;

export type Recreate_RecreateContainer_PreviousName = string;

export type Recreate_RecreateContainer_PreviousContainer = Shared_ContainerInspect | undefined;

export type Recreate_RecreateContainer_PreviousLookupErrorMessage = string;

export type Recreate_RecreateContainer_PreviousHealth = NonNullable<Shared_ContainerInspect['State']['Health']> | undefined;

export type Recreate_RecreateContainer_PreviouslyUnhealthy = boolean;

export type Recreate_RecreateContainer_Renamed = boolean;

export type Recreate_RecreateContainer_NewId = string | undefined;

export type Recreate_RecreateContainer_LastHealthDiagnostic = string | undefined;

export type Recreate_RecreateContainer_Created = Shared_ContainerInspect;

export type Recreate_RecreateContainer_InitialRestartCount = number;

export type Recreate_RecreateContainer_HealthNote = string;

export type Recreate_RecreateContainer_ErrorMessage = string;

export type Recreate_RecreateContainer_KeptAt = string;

export type Recreate_RecreateContainer_KeptTimestamp = string;

export type Recreate_RecreateContainer_KeptName = string;

export type Recreate_RecreateContainer_KeepErrorMessage = string;

export type Recreate_RecreateContainer_RollbackMessage = string;

export type Recreate_RecreateContainer_RollbackErrorMessage = string;

/**
 * Recreate - First Health Answer Seconds.
 *
 * @since 1.0.4
 */
export type Recreate_FirstHealthAnswerSeconds_Healthcheck = NonNullable<Shared_ContainerInspect['Config']['Healthcheck']> | undefined;

export type Recreate_FirstHealthAnswerSeconds_Returns = number;

export type Recreate_FirstHealthAnswerSeconds_Interval = number;

export type Recreate_FirstHealthAnswerSeconds_StartPeriod = number;

/**
 * Recreate - Wait Until Healthy.
 *
 * @since 0.0.1
 */
export type Recreate_WaitUntilHealthy_Id = string;

export type Recreate_WaitUntilHealthy_InitialRestartCount = number;

export type Recreate_WaitUntilHealthy_PreviouslyUnhealthy = boolean;

export type Recreate_WaitUntilHealthy_Options = Pick<Shared_Options, 'healthTimeoutSeconds' | 'settleSeconds'>;

export type Recreate_WaitUntilHealthy_Dependencies = Pick<Shared_Dependencies, 'engine' | 'sleep' | 'now'>;

export type Recreate_WaitUntilHealthy_OnHealthDiagnostic = (diagnostic: string) => void;

export type Recreate_WaitUntilHealthy_Returns = Promise<Recreate_WaitUntilHealthy_HealthNote>;

export type Recreate_WaitUntilHealthy_Deadline = number;

export type Recreate_WaitUntilHealthy_SettleDeadline = number;

export type Recreate_WaitUntilHealthy_Poll = () => Promise<Recreate_WaitUntilHealthy_HealthNote>;

export type Recreate_WaitUntilHealthy_Inspected = Shared_ContainerInspect;

export type Recreate_WaitUntilHealthy_RestartCount = number;

export type Recreate_WaitUntilHealthy_HealthStatus = string | undefined;

export type Recreate_WaitUntilHealthy_HealthNote = string;

export type Recreate_WaitUntilHealthy_FirstAnswerSeconds = number;

export type Recreate_WaitUntilHealthy_SlowHealthcheck = boolean;

export type Recreate_WaitUntilHealthy_HealthDiagnostic = Recreate_FormatHealthLogDiagnostic_Returns;

export type Recreate_WaitUntilHealthy_TimeoutDiagnostic = Recreate_FormatHealthLogDiagnostic_Returns;
