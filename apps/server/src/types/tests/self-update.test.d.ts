import type { DockerContainerInspect, DockerEngine } from 'outpost-package-docker-engine';
import type {
  SelfUpdateRequest,
  UpdateReport,
  UpdateResult,
} from 'outpost-package-updater';
import type { Mock, MockInstance } from 'vitest';

import type { Runner as Handoff } from '../../handoff.js';
import type { Config_LoadConfig_Settings_Updater } from '../config.d.ts';
import type { Handoff_Pending } from '../handoff.d.ts';
import type {
  SelfUpdate_Context_Engine,
  SelfUpdate_HelperPlan,
  SelfUpdate_Settings,
} from '../self-update.d.ts';

/**
 * Tests - Self Update - Create Context.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_CreateContext_FileName = string;

export type Tests_SelfUpdate_CreateContext_HelperExitCode = number | undefined;

export type Tests_SelfUpdate_CreateContext_Returns = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_CreateContext_Clock = number;

/**
 * Tests - Self Update.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_Directory = string;

export type Tests_SelfUpdate_Settings = SelfUpdate_Settings;

export type Tests_SelfUpdate_OutpostContainer = DockerContainerInspect;

export type Tests_SelfUpdate_Request = SelfUpdateRequest;

export type Tests_SelfUpdate_Pending = Handoff_Pending;

export type Tests_SelfUpdate_FakeEngine = { [Key in keyof SelfUpdate_Context_Engine]: Mock<SelfUpdate_Context_Engine[Key]> };

export type Tests_SelfUpdate_FakeContext_Engine = Tests_SelfUpdate_FakeEngine;

export type Tests_SelfUpdate_FakeContext_Handoff = Handoff;

export type Tests_SelfUpdate_FakeContext_Now = () => Date;

export type Tests_SelfUpdate_FakeContext_Settings = SelfUpdate_Settings;

export type Tests_SelfUpdate_FakeContext_Sleep = Mock<(milliseconds: number) => Promise<void>>;

export type Tests_SelfUpdate_FakeContext = {
  engine: Tests_SelfUpdate_FakeContext_Engine;
  handoff: Tests_SelfUpdate_FakeContext_Handoff;
  now: Tests_SelfUpdate_FakeContext_Now;
  settings: Tests_SelfUpdate_FakeContext_Settings;
  sleep: Tests_SelfUpdate_FakeContext_Sleep;
};

/**
 * Tests - Self Update - Finish Self Update - Finishes An Update And Removes The Previous Image.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_FinishSelfUpdate_FinishesAnUpdateAndRemovesThePreviousImage_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_FinishSelfUpdate_FinishesAnUpdateAndRemovesThePreviousImage_Report = UpdateReport;

/**
 * Tests - Self Update - Finish Self Update - Keeps The Helper When It Never Finished.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_FinishSelfUpdate_KeepsTheHelperWhenItNeverFinished_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_FinishSelfUpdate_KeepsTheHelperWhenItNeverFinished_Report = UpdateReport;

/**
 * Tests - Self Update - Finish Self Update - Leaves A Helper That Is Still Running After The Wait.
 *
 * @since 1.2.2
 */
export type Tests_SelfUpdate_FinishSelfUpdate_LeavesAHelperThatIsStillRunningAfterTheWait_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_FinishSelfUpdate_LeavesAHelperThatIsStillRunningAfterTheWait_Report = UpdateReport;

/**
 * Tests - Self Update - Finish Self Update - Remembers An Image That Was Rolled Back.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_FinishSelfUpdate_RemembersAnImageThatWasRolledBack_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_FinishSelfUpdate_RemembersAnImageThatWasRolledBack_Report = UpdateReport;

/**
 * Tests - Self Update - Finish Self Update - Waits For A Slow Helper Past The Hand Over Deadline.
 *
 * @since 1.2.2
 */
export type Tests_SelfUpdate_FinishSelfUpdate_WaitsForASlowHelperPastTheHandOverDeadline_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_FinishSelfUpdate_WaitsForASlowHelperPastTheHandOverDeadline_Pending = Handoff_Pending;

export type Tests_SelfUpdate_FinishSelfUpdate_WaitsForASlowHelperPastTheHandOverDeadline_Polls = number;

export type Tests_SelfUpdate_FinishSelfUpdate_WaitsForASlowHelperPastTheHandOverDeadline_Report = UpdateReport;

/**
 * Tests - Self Update - Hand Over - Hands Over And Reports A Helper That Stops Early.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_HandOver_HandsOverAndReportsAHelperThatStopsEarly_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_HandOver_HandsOverAndReportsAHelperThatStopsEarly_Pending = Handoff_Pending | undefined;

export type Tests_SelfUpdate_HandOver_HandsOverAndReportsAHelperThatStopsEarly_Result = UpdateResult;

/**
 * Tests - Self Update - Hand Over - Skips An Image That Failed To Start Last Time.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_HandOver_SkipsAnImageThatFailedToStartLastTime_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_HandOver_SkipsAnImageThatFailedToStartLastTime_Result = UpdateResult;

/**
 * Tests - Self Update - Hand Over - Stops A Helper That Never Reaches Outpost By The Hand Over Deadline.
 *
 * @since 1.2.2
 */
export type Tests_SelfUpdate_HandOver_StopsAHelperThatNeverReachesOutpostByTheHandOverDeadline_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_HandOver_StopsAHelperThatNeverReachesOutpostByTheHandOverDeadline_Result = UpdateResult;

/**
 * Tests - Self Update - Helper Updater Options - Gives The Helper The Saved Volume Backup Limit And Backup Volumes.
 *
 * @since 1.3.0
 */
export type Tests_SelfUpdate_HelperUpdaterOptions_GivesTheHelperTheSavedVolumeBackupLimitAndBackupVolumes_Updater = Config_LoadConfig_Settings_Updater;

/**
 * Tests - Self Update - Logs Each Step While Debug Logging Is On.
 *
 * @since 1.1.0
 */
export type Tests_SelfUpdate_LogsEachStepWhileDebugLoggingIsOn_Write = MockInstance<typeof process.stdout.write>;

export type Tests_SelfUpdate_LogsEachStepWhileDebugLoggingIsOn_Context = Tests_SelfUpdate_FakeContext;

export type Tests_SelfUpdate_LogsEachStepWhileDebugLoggingIsOn_Engine = Tests_SelfUpdate_RemoveExitedHelpers_RemovesOnlyStoppedHelpers_Engine;

export type Tests_SelfUpdate_LogsEachStepWhileDebugLoggingIsOn_Lines = string[];

/**
 * Tests - Self Update - Plan Helper - Plans A Helper With The Data And Socket Mounts.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_PlanHelper_PlansAHelperWithTheDataAndSocketMounts_Plan = SelfUpdate_HelperPlan | string;

/**
 * Tests - Self Update - Plan Helper - Plans A Helper With The Legacy Data Mount.
 *
 * @since 1.2.0
 */
export type Tests_SelfUpdate_PlanHelper_PlansAHelperWithTheLegacyDataMount_Plan = SelfUpdate_HelperPlan | string;

/**
 * Tests - Self Update - Plan Helper - Refuses Without A Data Volume Or Socket Mount.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_PlanHelper_RefusesWithoutADataVolumeOrSocketMount_WithoutData = SelfUpdate_HelperPlan | string;

export type Tests_SelfUpdate_PlanHelper_RefusesWithoutADataVolumeOrSocketMount_WithoutSocket = SelfUpdate_HelperPlan | string;

/**
 * Tests - Self Update - Remove Exited Helpers - Removes Only Stopped Helpers.
 *
 * @since 1.0.0
 */
export type Tests_SelfUpdate_RemoveExitedHelpers_RemovesOnlyStoppedHelpers_Engine = {
  listContainersByLabel: Mock<DockerEngine['listContainersByLabel']>;
  removeContainer: Mock<DockerEngine['removeContainer']>;
};
