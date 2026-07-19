/**
 * Read shapes for persisted dropped-usage records (svc → web). The wire form
 * (runner → svc) is `DroppedLlmUsageWireDTO` in ./runEvent.dto.
 */
/** One persisted dropped record, returned by the per-run endpoint. */
export interface DroppedLlmUsageRecordDTO {
    id: string;
    organizationId: string;
    flowRunId: string;
    vertexId: string;
    componentType: string;
    dropSeq: number;
    reason: string;
    inputTokens: number;
    outputTokens: number;
    cacheCreationTokens: number;
    cacheReadTokens: number;
    durationSec: number | null;
    characterCount: number | null;
    occurredAt: string;
    createdAt: string;
}
/** One aggregated row (per org/flow/component/source) for the platform-admin view. */
export interface DroppedLlmUsageAggregateRowDTO {
    organizationId: string;
    flowId: string | null;
    /** Null for TOKEN_SVC_REJECT rows (no component context on the metering path). */
    componentType: string | null;
    /** Discriminates runner-emitted drops from token-svc permanent rejections. */
    source: 'RUNNER_DROP' | 'TOKEN_SVC_REJECT';
    droppedCount: number;
    totalInputTokens: number;
    totalOutputTokens: number;
    firstOccurredAt: string;
    lastOccurredAt: string;
}
