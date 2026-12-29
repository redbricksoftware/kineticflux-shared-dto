export declare enum RunStatusENUM {
    QUEUED = "QUEUED",
    RUNNING = "RUNNING",
    SUCCEEDED = "SUCCEEDED",
    FAILED = "FAILED",
    TIMED_OUT = "TIMED_OUT",
    CANCELLED = "CANCELLED"
}
export declare enum RunTriggerENUM {
    API = "API",
    MANUAL_UI = "MANUAL_UI",
    MANUAL_RERUN = "MANUAL_RERUN",
    WEBHOOK = "WEBHOOK",
    SCHEDULE = "SCHEDULE",
    MCP = "MCP",
    TEMPLATE_TEST = "TEMPLATE_TEST",
    POLLING = "POLLING",
    ASSIST = "ASSIST",
    /** Run enqueued by a streaming trigger session (e.g. Kafka). */
    STREAMING = "STREAMING"
}
export declare enum RunPriorityTierENUM {
    HIGH = "HIGH",
    DEFAULT = "DEFAULT",
    LOW = "LOW"
}
/**
 * The BullMQ queue of each priority tier. svc adds a run to the queue of its tier, a
 * worker serves one of them, and the reaper watches all: nobody may spell a name itself.
 */
export declare const RUN_QUEUE_BY_TIER: {
    readonly [RunPriorityTierENUM.DEFAULT]: 'runs-default';
    readonly [RunPriorityTierENUM.HIGH]: 'runs-high';
    readonly [RunPriorityTierENUM.LOW]: 'runs-low';
};
export type RunQueueName = (typeof RUN_QUEUE_BY_TIER)[RunPriorityTierENUM];
export declare const RUN_QUEUE_NAMES: readonly RunQueueName[];
export declare enum FlowRunKindENUM {
    FULL = "FULL",
    PARTIAL = "PARTIAL",
    /**
     * Editor "test this node" execution: exactly the `targetVertexId` vertex runs,
     * with NO upstream ancestors and NO incoming edges. The caller's inputs are
     * supplied directly as the vertex's seed (keyed under its vertex id in
     * `FlowRun.inputs`), which is what distinguishes it from PARTIAL — a PARTIAL
     * run executes the whole upstream cone and derives the target's inputs from it.
     */
    SINGLE_VERTEX = "SINGLE_VERTEX"
}
/** User-selected input mode for a manual rerun (spec 2026-07-18-rerun-ux D1/D2). */
export declare enum RerunInputModeENUM {
    ORIGINAL = "ORIGINAL",
    NONE = "NONE"
}
/** Which graph a manual rerun executes (spec D3). */
export declare enum RerunVersionModeENUM {
    CURRENT = "CURRENT",
    ORIGINAL = "ORIGINAL"
}
