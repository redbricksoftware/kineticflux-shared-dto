import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { FlowRunKindENUM, RunPriorityTierENUM, RunStatusENUM, RunTriggerENUM } from '../shared/enums/flowRun.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import type { FlowGraph } from './flow.entity.js';
import { Flow } from './flow.entity.js';
import { Trigger } from '../triggers/trigger.entity.js';
import { FlowVersion } from './flowVersion.entity.js';
import { RerunOptionsDTO } from './rerunOptions.dto.js';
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
     * SECURITY (audit runner-M2): per-run opaque nonce included in the BullMQ
     * job payload. The runner verifies the payload nonce against this column
     * before processing. A Redis-level attacker who replays a job payload
     * can't forge a valid nonce, and a freshly-enqueued legitimate job
     * always carries a fresh nonce.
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
