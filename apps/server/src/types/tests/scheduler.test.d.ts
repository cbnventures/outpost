import type { UpdateReport } from 'outpost-package-updater';
import type { Mock, MockInstance } from 'vitest';

import type { Runner as History } from '../../history.js';
import type { Runner as Scheduler } from '../../scheduler.js';
import type {
  Shared_CheckTrigger,
  Shared_CycleAction,
  Shared_SchedulerEvent,
} from '../shared.d.ts';

/**
 * Tests - Scheduler.
 *
 * @since 1.0.0
 */
export type Tests_Scheduler_Directory = string;

/**
 * Tests - Scheduler - Scheduler - Persists Whole Cycle Failures.
 *
 * @since 1.0.0
 */
export type Tests_Scheduler_Scheduler_PersistsWholeCycleFailures_History = History;

export type Tests_Scheduler_Scheduler_PersistsWholeCycleFailures_Scheduler = Scheduler;

export type Tests_Scheduler_Scheduler_PersistsWholeCycleFailures_Stderr = MockInstance<typeof process.stderr.write>;

export type Tests_Scheduler_Scheduler_PersistsWholeCycleFailures_Reloaded = History;

/**
 * Tests - Scheduler - Scheduler - Resumes A Handed Over Check Once And Holds The Lock.
 *
 * @since 1.0.0
 */
export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_History = History;

export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Scheduler = Scheduler;

export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Stdout = MockInstance<typeof process.stdout.write>;

export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Report = UpdateReport;

export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Gate_Release = ((value: void) => void) | undefined;

export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Gate = {
  release: Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Gate_Release;
};

export type Tests_Scheduler_Scheduler_ResumesAHandedOverCheckOnceAndHoldsTheLock_Finished = Promise<void>;

/**
 * Tests - Scheduler - Scheduler - Tells Listeners When A Check Starts And Finishes.
 *
 * @since 1.0.0
 */
export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_History = History;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_ContainerIds = string[] | undefined;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_Source = Shared_CheckTrigger;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_Action = Shared_CycleAction;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_Rollback = boolean;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle = (containerIds: Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_ContainerIds, source: Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_Source, action: Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_Action, rollback: Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle_Rollback) => Promise<UpdateReport>;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_RunCycle = Mock<Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Cycle>;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Scheduler = Scheduler;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Event = Shared_SchedulerEvent;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Events = Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Event[];

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Stdout = MockInstance<typeof process.stdout.write>;

export type Tests_Scheduler_Scheduler_TellsListenersWhenACheckStartsAndFinishes_Unsubscribe = () => void;
