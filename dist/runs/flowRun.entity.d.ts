import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { User } from '../auth/user.entity';
import { FlowRunKindENUM, RunPriorityTierENUM, RunStatusENUM, RunTriggerENUM } from '../shared/enums/flowRun.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import type { FlowGraph } from './flow.entity';
import { Flow } from './flow.entity';
export declare class FlowRun {
    flowRunId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    parentFlowRunId: string | null;
    parentFlowRun: Relation<FlowRun> | null;
    status: RunStatusENUM;
    triggeredBy: RunTriggerENUM;
    actorUserId: string | null;
    actorUser: Relation<User> | null;
    priorityTier: RunPriorityTierENUM;
    kind: FlowRunKindENUM;
    targetVertexId: string | null;
    inputs: object;
    flowSnapshot: FlowGraph;
    result: object | null;
    error: object | null;
    attempt: number;
    maxRetries: number;
    autoRetry: boolean;
    timeoutSeconds: number | null;
    workerId: string | null;
    startedAt: Date | null;
    finishedAt: Date | null;
    heartbeatAt: Date | null;
    enqueuedAt: Date;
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
}
