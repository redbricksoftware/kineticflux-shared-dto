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
/** One aggregated row (per org/flow/component) for the platform-admin view. */
export interface DroppedLlmUsageAggregateRowDTO {
    organizationId: string;
    flowId: string | null;
    componentType: string;
    droppedCount: number;
    totalInputTokens: number;
    totalOutputTokens: number;
    firstOccurredAt: string;
    lastOccurredAt: string;
}
