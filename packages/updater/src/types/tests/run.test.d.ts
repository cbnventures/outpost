import type { Mock } from 'vitest';

import type {
  Shared_ContainerInspect,
  Shared_Dependencies,
  Shared_Dependencies_UpdateSelf,
  Shared_Engine,
  Shared_ImageInspect,
  Shared_Options,
  Shared_Report,
} from '../shared.d.ts';

/**
 * Run - Create Dependencies.
 *
 * @since 0.0.1
 */
export type Tests_Run_CreateDependencies_State_LocalDigest = string;

export type Tests_Run_CreateDependencies_State_CurrentRepoDigests = string[] | undefined;

export type Tests_Run_CreateDependencies_State_NewRestartCount = number | undefined;

export type Tests_Run_CreateDependencies_State_NewRestarting = boolean | undefined;

export type Tests_Run_CreateDependencies_State_NewStatus = string | undefined;

export type Tests_Run_CreateDependencies_State_ListError = Error | undefined;

export type Tests_Run_CreateDependencies_State_CleanupError = Error | undefined;

export type Tests_Run_CreateDependencies_State_RemoteDigest = string | undefined;

export type Tests_Run_CreateDependencies_State_RemoteStatus = number | undefined;

export type Tests_Run_CreateDependencies_State_Identity = Shared_ImageInspect['Identity'];

export type Tests_Run_CreateDependencies_State_Descriptor = boolean | undefined;

export type Tests_Run_CreateDependencies_State_OldHealth = string | undefined;

export type Tests_Run_CreateDependencies_State_NewHealth = string | undefined;

export type Tests_Run_CreateDependencies_State_NewHealthcheck = Shared_ContainerInspect['Config']['Healthcheck'];

export type Tests_Run_CreateDependencies_State_CurrentImageMissing = boolean | undefined;

export type Tests_Run_CreateDependencies_State_CurrentContainerConfig = Shared_ContainerInspect['Config'] | undefined;

export type Tests_Run_CreateDependencies_State_CurrentImageConfig = Shared_ImageInspect['Config'];

export type Tests_Run_CreateDependencies_State_NewImageConfig = Shared_ImageInspect['Config'];

export type Tests_Run_CreateDependencies_State = {
  localDigest: Tests_Run_CreateDependencies_State_LocalDigest;
  currentRepoDigests?: Tests_Run_CreateDependencies_State_CurrentRepoDigests;
  newRestartCount?: Tests_Run_CreateDependencies_State_NewRestartCount;
  newRestarting?: Tests_Run_CreateDependencies_State_NewRestarting;
  newStatus?: Tests_Run_CreateDependencies_State_NewStatus;
  listError?: Tests_Run_CreateDependencies_State_ListError;
  cleanupError?: Tests_Run_CreateDependencies_State_CleanupError;
  remoteDigest?: Tests_Run_CreateDependencies_State_RemoteDigest;
  remoteStatus?: Tests_Run_CreateDependencies_State_RemoteStatus;
  identity?: Tests_Run_CreateDependencies_State_Identity;
  descriptor?: Tests_Run_CreateDependencies_State_Descriptor;
  oldHealth?: Tests_Run_CreateDependencies_State_OldHealth;
  newHealth?: Tests_Run_CreateDependencies_State_NewHealth;
  newHealthcheck?: Tests_Run_CreateDependencies_State_NewHealthcheck;
  currentImageMissing?: Tests_Run_CreateDependencies_State_CurrentImageMissing;
  currentContainerConfig?: Tests_Run_CreateDependencies_State_CurrentContainerConfig;
  currentImageConfig?: Tests_Run_CreateDependencies_State_CurrentImageConfig;
  newImageConfig?: Tests_Run_CreateDependencies_State_NewImageConfig;
};

export type Tests_Run_CreateDependencies_RunningAfterStart = boolean;

export type Tests_Run_CreateDependencies_Returns = Tests_Run_FakeDependencies;

export type Tests_Run_CreateDependencies_Clock = number;

export type Tests_Run_CreateDependencies_NewInspectCount = number;

export type Tests_Run_CreateDependencies_IsCreated = boolean;

/**
 * Run - Create Self Dependencies.
 *
 * @since 1.0.0
 */
export type Tests_Run_CreateSelfDependencies_WithUpdateSelf = boolean;

export type Tests_Run_CreateSelfDependencies_UpdateSelf = Mock<Shared_Dependencies_UpdateSelf>;

export type Tests_Run_CreateSelfDependencies_Returns = Tests_Run_FakeDependencies & {
  updateSelf?: Tests_Run_CreateSelfDependencies_UpdateSelf;
};

export type Tests_Run_CreateSelfDependencies_Clock = number;

/**
 * Run.
 *
 * @since 0.0.1
 */
export type Tests_Run_Options = Shared_Options;

export type Tests_Run_InspectContainer = Shared_Engine['inspectContainer'];

export type Tests_Run_InspectImage = Shared_Engine['inspectImage'];

export type Tests_Run_FetchFunction = Shared_Dependencies['fetchFunction'];

export type Tests_Run_Sleep = Shared_Dependencies['sleep'];

export type Tests_Run_UpdateSelf = Shared_Dependencies_UpdateSelf;

export type Tests_Run_FakeEngine = { [Key in keyof Shared_Engine]: Mock<NonNullable<Shared_Engine[Key]>> };

export type Tests_Run_FakeDependencies_Engine = Tests_Run_FakeEngine;

export type Tests_Run_FakeDependencies_FetchFunction = Mock<Shared_Dependencies['fetchFunction']>;

export type Tests_Run_FakeDependencies_Sleep = Mock<Shared_Dependencies['sleep']>;

export type Tests_Run_FakeDependencies_Now = Shared_Dependencies['now'];

export type Tests_Run_FakeDependencies_FindCredentials = Mock<Shared_Dependencies['findCredentials']>;

export type Tests_Run_FakeDependencies_FindRejectedImage = Mock<Shared_Dependencies['findRejectedImage']>;

export type Tests_Run_FakeDependencies_RememberRejectedImage = Mock<Shared_Dependencies['rememberRejectedImage']>;

export type Tests_Run_FakeDependencies_ForgetRejectedImage = Mock<Shared_Dependencies['forgetRejectedImage']>;

export type Tests_Run_FakeDependencies_FindImageConfig = Mock<NonNullable<Shared_Dependencies['findImageConfig']>>;

export type Tests_Run_FakeDependencies_RememberImageConfig = Mock<NonNullable<Shared_Dependencies['rememberImageConfig']>>;

export type Tests_Run_FakeDependencies_PruneImageConfigs = Mock<NonNullable<Shared_Dependencies['pruneImageConfigs']>>;

export type Tests_Run_FakeDependencies = {
  engine: Tests_Run_FakeDependencies_Engine;
  fetchFunction: Tests_Run_FakeDependencies_FetchFunction;
  sleep: Tests_Run_FakeDependencies_Sleep;
  now: Tests_Run_FakeDependencies_Now;
  findCredentials: Tests_Run_FakeDependencies_FindCredentials;
  findRejectedImage: Tests_Run_FakeDependencies_FindRejectedImage;
  rememberRejectedImage: Tests_Run_FakeDependencies_RememberRejectedImage;
  forgetRejectedImage: Tests_Run_FakeDependencies_ForgetRejectedImage;
  findImageConfig: Tests_Run_FakeDependencies_FindImageConfig;
  rememberImageConfig: Tests_Run_FakeDependencies_RememberImageConfig;
  pruneImageConfigs: Tests_Run_FakeDependencies_PruneImageConfigs;
};

/**
 * Run - Run Update Cycle - Bypasses A Rolled Back Image Only Without Rollback.
 *
 * @since 1.0.3
 */
export type Tests_Run_RunUpdateCycle_BypassesARolledBackImageOnlyWithoutRollback_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_BypassesARolledBackImageOnlyWithoutRollback_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Checks Pulled Images On The Containerd Image Store.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_UntaggedDependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_RolledBackDependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_OlderDependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_Report = Shared_Report;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_UntaggedReport = Shared_Report;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_RolledBackReport = Shared_Report;

export type Tests_Run_RunUpdateCycle_ChecksPulledImagesOnTheContainerdImageStore_OlderReport = Shared_Report;

/**
 * Run - Run Update Cycle - Checks Without Pulling Or Recreating.
 *
 * @since 1.1.0
 */
export type Tests_Run_RunUpdateCycle_ChecksWithoutPullingOrRecreating_Dependencies = Tests_Run_CreateSelfDependencies_Returns;

export type Tests_Run_RunUpdateCycle_ChecksWithoutPullingOrRecreating_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Hands Outpost Named Like A Built In Object Property To Update Self.
 *
 * @since 1.3.0
 */
export type Tests_Run_RunUpdateCycle_HandsOutpostNamedLikeABuiltInObjectPropertyToUpdateSelf_Dependencies = Tests_Run_CreateSelfDependencies_Returns;

export type Tests_Run_RunUpdateCycle_HandsOutpostNamedLikeABuiltInObjectPropertyToUpdateSelf_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Hands Outpost To Update Self After The Other Containers.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_HandsOutpostToUpdateSelfAfterTheOtherContainers_Dependencies = Tests_Run_CreateSelfDependencies_Returns;

export type Tests_Run_RunUpdateCycle_HandsOutpostToUpdateSelfAfterTheOtherContainers_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Holds A Rejected Image During Checks.
 *
 * @since 1.1.0
 */
export type Tests_Run_RunUpdateCycle_HoldsARejectedImageDuringChecks_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_HoldsARejectedImageDuringChecks_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Keeps An Unhealthy Replacement When The Old Container Was Unhealthy.
 *
 * @since 1.0.3
 */
export type Tests_Run_RunUpdateCycle_KeepsAnUnhealthyReplacementWhenTheOldContainerWasUnhealthy_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_KeepsAnUnhealthyReplacementWhenTheOldContainerWasUnhealthy_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Keeps An Unhealthy Replacement Without Rollback.
 *
 * @since 1.1.0
 */
export type Tests_Run_RunUpdateCycle_KeepsAnUnhealthyReplacementWithoutRollback_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_KeepsAnUnhealthyReplacementWithoutRollback_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Keeps A Replacement Whose Healthcheck Answers After The Timeout.
 *
 * @since 1.0.4
 */
export type Tests_Run_RunUpdateCycle_KeepsAReplacementWhoseHealthcheckAnswersAfterTheTimeout_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_KeepsAReplacementWhoseHealthcheckAnswersAfterTheTimeout_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Keeps Checking Pulled Images That The Registry Turns Away.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_KeepsCheckingPulledImagesThatTheRegistryTurnsAway_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_KeepsCheckingPulledImagesThatTheRegistryTurnsAway_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Looks Up Each Registry Sign In Once Per Cycle.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_LooksUpEachRegistrySignInOncePerCycle_Dependencies = Tests_Run_CreateSelfDependencies_Returns;

/**
 * Run - Run Update Cycle - Protects Known Database Images In Opt Out Mode Until Opted In.
 *
 * @since 1.3.0
 */
export type Tests_Run_RunUpdateCycle_ProtectsKnownDatabaseImagesInOptOutModeUntilOptedIn_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ProtectsKnownDatabaseImagesInOptOutModeUntilOptedIn_Report = Shared_Report;

export type Tests_Run_RunUpdateCycle_ProtectsKnownDatabaseImagesInOptOutModeUntilOptedIn_OptedInDependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ProtectsKnownDatabaseImagesInOptOutModeUntilOptedIn_OptedInReport = Shared_Report;

/**
 * Run - Run Update Cycle - Refuses Disabled Rollback For Outpost.
 *
 * @since 1.1.0
 */
export type Tests_Run_RunUpdateCycle_RefusesDisabledRollbackForOutpost_Dependencies = Tests_Run_CreateSelfDependencies_Returns;

export type Tests_Run_RunUpdateCycle_RefusesDisabledRollbackForOutpost_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Remembers An Image That Rolls Back.
 *
 * @since 1.0.3
 */
export type Tests_Run_RunUpdateCycle_RemembersAnImageThatRollsBack_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_RemembersAnImageThatRollsBack_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Reports A Cycle Failure And Notifies.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_ReportsACycleFailure_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ReportsACycleFailure_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Reports Missing Image Metadata.
 *
 * @since 1.1.0
 */
export type Tests_Run_RunUpdateCycle_ReportsMissingImageMetadata_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ReportsMissingImageMetadata_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Reports Updated When Cleanup Fails.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_ReportsUpdatedWhenCleanupFails_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_ReportsUpdatedWhenCleanupFails_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Rolls Back An Unhealthy Replacement Of A Healthy Container.
 *
 * @since 1.0.3
 */
export type Tests_Run_RunUpdateCycle_RollsBackAnUnhealthyReplacementOfAHealthyContainer_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_RollsBackAnUnhealthyReplacementOfAHealthyContainer_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Rolls Back A Replacement Still Starting When Its Healthcheck Should Have Answered.
 *
 * @since 1.0.4
 */
export type Tests_Run_RunUpdateCycle_RollsBackAReplacementStillStartingWhenItsHealthcheckShouldHaveAnswered_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_RollsBackAReplacementStillStartingWhenItsHealthcheckShouldHaveAnswered_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Rolls Back When The New Container Stops.
 *
 * @since 0.0.1
 */
export type Tests_Run_RunUpdateCycle_RollsBackWhenTheNewContainerStops_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_RollsBackWhenTheNewContainerStops_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Rolls Back When The Replacement Restarts.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_RollsBackWhenTheReplacementRestarts_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_RollsBackWhenTheReplacementRestarts_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Skips An Image That Was Rolled Back.
 *
 * @since 1.0.3
 */
export type Tests_Run_RunUpdateCycle_SkipsAnImageThatWasRolledBack_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_SkipsAnImageThatWasRolledBack_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Skips Images Of Unknown Origin That The Registry Lacks.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_SkipsImagesOfUnknownOriginThatTheRegistryLacks_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_SkipsImagesOfUnknownOriginThatTheRegistryLacks_RefusedDependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_SkipsImagesOfUnknownOriginThatTheRegistryLacks_Report = Shared_Report;

export type Tests_Run_RunUpdateCycle_SkipsImagesOfUnknownOriginThatTheRegistryLacks_RefusedReport = Shared_Report;

/**
 * Run - Run Update Cycle - Skips Images That Docker Built On This Host.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_SkipsImagesThatDockerBuiltOnThisHost_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_SkipsImagesThatDockerBuiltOnThisHost_ClassicDependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_SkipsImagesThatDockerBuiltOnThisHost_Report = Shared_Report;

export type Tests_Run_RunUpdateCycle_SkipsImagesThatDockerBuiltOnThisHost_ClassicReport = Shared_Report;

/**
 * Run - Run Update Cycle - Skips Outpost When Nothing Can Update It.
 *
 * @since 1.0.0
 */
export type Tests_Run_RunUpdateCycle_SkipsOutpostWhenNothingCanUpdateIt_Dependencies = Tests_Run_CreateSelfDependencies_Returns;

export type Tests_Run_RunUpdateCycle_SkipsOutpostWhenNothingCanUpdateIt_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Skips Pulling When The Digest Matches.
 *
 * @since 0.0.1
 */
export type Tests_Run_RunUpdateCycle_SkipsPullingWhenTheDigestMatches_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_SkipsPullingWhenTheDigestMatches_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Updates And Cleans Up When A New Image Exists.
 *
 * @since 0.0.1
 */
export type Tests_Run_RunUpdateCycle_UpdatesAndCleansUpWhenANewImageExists_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_UpdatesAndCleansUpWhenANewImageExists_Report = Shared_Report;

/**
 * Run - Run Update Cycle - Uses Cached Image Defaults.
 *
 * @since 1.1.0
 */
export type Tests_Run_RunUpdateCycle_UsesCachedImageDefaults_Dependencies = Tests_Run_FakeDependencies;

export type Tests_Run_RunUpdateCycle_UsesCachedImageDefaults_Report = Shared_Report;

export type Tests_Run_RunUpdateCycle_UsesCachedImageDefaults_CreateCall = Parameters<Shared_Engine['createContainer']> | undefined;

export type Tests_Run_RunUpdateCycle_UsesCachedImageDefaults_CreateBody = Record<string, unknown>;
