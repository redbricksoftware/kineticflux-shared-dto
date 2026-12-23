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
    /**
     * Dot-separated outer→inner loop iteration indices (e.g. `'2.0.7'`); null for
     * non-loop vertices and for rows written before the column existed.
     *
     * The read-side half of R2. The column is the writers' convergence key, so
     * nested-loop iterations that used to collapse onto one row now survive as
     * distinct rows — but a client that still dedupes by (vertexId,
     * iterationIndex) collapses them right back, because `iterationIndex` carries
     * only the innermost index and repeats on every outer iteration. Clients must
     * key on this field instead.
     *
     * OPTIONAL rather than definite-assignment (matching `payloadPurgedAt` below)
     * so svc's `toDTO` keeps compiling until it maps the column; once that lands
     * the field is always present. Do not read its ABSENCE as "not in a loop" —
     * check for `null`.
     */
    loopIterationPath?: string | null;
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
    unpricedCallCount?: number;
    usageEventId: string | null;
    modelSlug: string | null;
    providerSlug: string | null;
    usageOccurredAt: string | null;
    payloadPurgedAt?: string | null;
}
