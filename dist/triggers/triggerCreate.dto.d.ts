import { SessionKeyStrategyENUM } from '../shared/enums/conversation.enum.js';
import { SignatureStrategyENUM, TriggerKindENUM } from '../shared/enums/trigger.enum.js';
import { type ScheduleFrequency } from './scheduleTriggerConfig.js';
/**
 * Create-time DTO. The signing secret is generated server-side (32 random
 * bytes hex), persisted to a SecretRef, and returned plaintext **once** in
 * the response — same contract as langflow's per-flow API key reveal.
 */
export declare class WebhookTriggerConfigDTO {
    signatureStrategy?: SignatureStrategyENUM;
    signatureHeader?: string;
    timestampHeader?: string | null;
    replayWindowSeconds?: number;
    maxBodyBytes?: number;
    vendor?: string;
    eventTypes?: string[];
    captureBody?: boolean;
    sessionKeyStrategy?: SessionKeyStrategyENUM;
}
export declare class ScheduleSpecDTO {
    frequency: ScheduleFrequency;
    interval?: number;
    atTime?: string;
    daysOfWeek?: string[];
    dayOfMonth?: number;
}
export declare class ScheduleTriggerConfigDTO {
    mode?: 'structured' | 'cron';
    spec?: ScheduleSpecDTO;
    cron?: string;
    timezone?: string;
    overlapPolicy?: 'SKIP' | 'ALLOW';
    priorityTier?: 'HIGH' | 'DEFAULT' | 'LOW';
}
export declare class CreateTriggerDTO {
    vertexId: string;
    name?: string;
    kind: TriggerKindENUM;
    enabled?: boolean;
    config?: WebhookTriggerConfigDTO;
    scheduleConfig?: ScheduleTriggerConfigDTO;
}
export declare class UpdateTriggerDTO {
    name?: string;
    enabled?: boolean;
    config?: WebhookTriggerConfigDTO;
    rotateSecret?: boolean;
    rotatePollingSecret?: boolean;
    scheduleConfig?: ScheduleTriggerConfigDTO;
}
/**
 * Response shape for `POST /organizations/:orgId/flows/:flowId/triggers` and
 * for `PATCH ... { rotateSecret: true }`. The `signingSecret` field is the
 * **only** time we return plaintext — clients must capture it immediately.
 */
export declare class TriggerWithSecretDTO {
    triggerId: string;
    organizationId: string;
    flowId: string;
    vertexId: string;
    kind: TriggerKindENUM;
    name: string | null;
    enabled: boolean;
    config: Record<string, unknown>;
    signingSecretRefId: string | null;
    signingSecret: string | null;
    pollingSecret: string | null;
    pollingSecretRefId: string | null;
}
