import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { FlowRunKindENUM, RunPriorityTierENUM, RunStatusENUM, RunTriggerENUM } from '../shared/enums/flowRun.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import type { StepUpgrade } from '../upgrade/types.js';
import type { FlowGraph } from './flow.entity.js';
import { Flow } from './flow.entity.js';
import { Trigger } from '../triggers/trigger.entity.js';
import { FlowVersion } from './flowVersion.entity.js';
import { RerunOptionsDTO } from './rerunOptions.dto.js';
/** A step of a run, or a tool in it, with the version in which a worker has to know it. */
export interface RequiredStep {
    nodeId: string;
    componentId: string;
    version: number;
}
export declare class FlowRun {
    flowRunId: string;
    ensureFlowRunId(): void;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    parentFlowRunId: string | null;
    parentFlowRun: Relation<FlowRun> | null;
    rootFlowRunId: string | null;
    flowVersionId: string | null;
    flowVersion: Relation<FlowVersion> | null;
    flowVersionNumber?: number;
    rerunOptions?: RerunOptionsDTO;
    chainCount?: number;
    hasDiagnosis?: boolean;
    waitingForSteps?: RequiredStep[];
    triggerId: string | null;
    trigger: Relation<Trigger> | null;
    status: RunStatusENUM;
    triggeredBy: RunTriggerENUM;
    mcpServerId: string | null;
    actorUserId: string | null;
    actorUser: Relation<User> | null;
    priorityTier: RunPriorityTierENUM;
    kind: FlowRunKindENUM;
    targetVertexId: string | null;
    sessionId: string | null;
    conversationId: string | null;
    principalId: string | null;
    inputs: object;
    /**
     * Where the inputs are, when svc put them in the bucket for a run on an agent; `inputs` then
     * holds a note about that. Only svc writes it. A `$ref` in `inputs` says nothing: it can be from
     * the caller. Never loaded by default, so no answer of the API holds it.
     */
    offloadedInputsKey?: string | null;
    flowSnapshot: FlowGraph;
    /**
     * The graph as a run of the cloud executes it, prepared by svc: the steps of this run (for a target those that lead to it),
     * each moved to the live version of its component, and what the upgrade says about each step that was of another version.
     * `flowSnapshot` stays as the author saved it, and the hashes are of that one (D122). Null means that there is no step to
     * report: the run executes `flowSnapshot`. It does not mean "nothing was moved", for a step that could not be moved is
     * reported, too, and stops the run. Always null for a run on an agent, which moves the steps itself.
     */
    preparedGraph?: {
        graph: FlowGraph;
        steps: StepUpgrade[];
    } | null;
    /** `runner_v1.step_sets`: which steps, as componentId@version, a worker has to know to take this run. Null for a run on an agent. */
    stepSetId?: string | null;
    /** Somebody has asked for the end of this run while it was running. It gets no further attempt. */
    cancelRequestedAt?: Date | null;
    result: object | null;
    vertexConfigHashes: Record<string, string> | null;
    seedOutputs: Record<string, unknown> | null;
    error: object | null;
    attempt: number;
    maxRetries: number;
    autoRetry: boolean;
    timeoutSeconds: number | null;
    workerId: string | null;
    runnerVersion: string | null;
    runnerInstanceId: string | null;
    startedAt: Date | null;
    finishedAt: Date | null;
    heartbeatAt: Date | null;
    /**
     * Durability marker for the flow-compute flux-credit charge. Set only after
     * token-svc has accepted the debit for this run; NULL means "terminal but not
     * yet charged", which is exactly the predicate the sweep re-drives. The charge
     * itself is idempotent on flowRunId, so a crash between the POST and this
     * stamp self-heals (the sweep's replay is a no-op that re-stamps).
     */
    computeChargedAt: Date | null;
    /**
     * Each attempt in order, `ms` once it has ended. Written only by the trigger
     * `flow_runs_compute_attempts` of svc, never by an application. `kept`: how much of `ms`
     * went into steps whose output the next attempt went on with. `wrote`: it had begun to
     * write to the outside. `lost`: the platform lost it, `seen` (epoch ms) is its last sign
     * of life. `free`: it is not charged for that.
     * Not loaded by default; null for runs from before it was recorded.
     */
    computeAttempts?: Array<{
        attempt: number;
        ms?: number;
        kept?: number;
        wrote?: boolean;
        lost?: boolean;
        seen?: number;
        free?: boolean;
    }> | null;
    billableComputeMs?: number | null;
    enqueuedAt: Date;
    /**
     * Whose run this is: a claim writes a new one (`runner_v1.claim_next_run`), and only who knows it can read the run or
     * write to it. Whoever puts the run back changes it, so a worker that comes back late finds that the run is no longer its
     * own. It is never given out by the API.
     */
    enqueueNonce: string | null;
    /**
     * The `enqueueNonce` of the attempt that has written nothing yet. The worker sets it
     * when it claims the run and clears it before the first step whose repetition could
     * write twice; the reaper repeats the attempt of a lost worker only while the two are
     * equal. Anything else, also what a worker that does not know the column leaves behind,
     * means "may have written". Internal to the runner, so it is never loaded by default.
     */
    unwrittenNonce?: string | null;
    rescueAttempt: number;
    executionTargetAgentId?: string | null;
    retryAvailableAt?: Date | null;
    totalCostMicros: string;
    unpricedCallCount: number;
    standardFields: StandardFields;
}
export declare class CreateFlowRunDTO {
    organizationId: string;
    flowId: string;
    triggeredBy: RunTriggerENUM;
    actorUserId?: string;
    priorityTier?: RunPriorityTierENUM;
    inputs?: object;
    timeoutSeconds?: number;
    maxRetries?: number;
    parentFlowRunId?: string;
    triggerId?: string | null;
}
