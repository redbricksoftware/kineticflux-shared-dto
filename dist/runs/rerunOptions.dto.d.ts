import { RunStatusENUM, RunTriggerENUM } from '../shared/enums/flowRun.enum.js';
/** Read-time preflight telling the UI which rerun actions are valid (spec D7). Never persisted. */
export declare class RerunOptionsDTO {
    rerunnable: boolean;
    hasOriginalInputs: boolean;
    flowRequiresInput: boolean;
    flowRequiresInputOriginal: boolean;
    versionDiffers: boolean;
    flowDeleted: boolean;
    flowPublished: boolean;
}
/** One link of a rerun chain, oldest-first (spec D4). */
export declare class RunChainEntryDTO {
    flowRunId: string;
    status: RunStatusENUM;
    enqueuedAt: Date;
    finishedAt: Date | null;
    triggeredBy: RunTriggerENUM;
}
