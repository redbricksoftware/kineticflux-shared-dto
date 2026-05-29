import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
import type { VertexErrorPayload, VertexIOSummary, VertexSkipReason } from './flowRunVertexResult.entity.js';
/**
 * Wire DTO for `GET /organizations/:orgId/runs/:flowRunId/vertex-results`.
 * Mirrors the entity field-for-field with timestamps serialized as ISO strings.
 */
export declare class FlowRunVertexResultDTO {
    flowRunVertexResultId: string;
    organizationId: string;
    flowRunId: string;
    vertexId: string;
    loopVertexId: string | null;
    iterationIndex: number | null;
    iterationTotal: number | null;
    componentId: string;
    vendor: string | null;
    status: VertexResultStatusENUM;
    startedAt: string | null;
    finishedAt: string | null;
    durationMs: number | null;
    inputSummary: VertexIOSummary | null;
    outputSummary: VertexIOSummary | null;
    error: VertexErrorPayload | null;
    skipReason: VertexSkipReason | null;
    reusedFromRunId: string | null;
    eventSeq: string;
    createdAt: string;
    inputTokens: string;
    outputTokens: string;
    cacheCreationTokens: string;
    cacheReadTokens: string;
    costMicros: string;
    usageEventId: string | null;
    modelSlug: string | null;
    providerSlug: string | null;
    usageOccurredAt: string | null;
    payloadPurgedAt?: string | null;
}
