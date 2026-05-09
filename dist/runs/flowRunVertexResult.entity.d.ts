import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import { FlowRun } from './flowRun.entity';
/**
 * Single-line, sanitized error summary persisted on a per-vertex result row.
 * `errorType` is the engine's classification ('ComponentExecutionError',
 * 'TimeoutError', 'AbortError', 'Unknown'). `redactedStack` is optional and
 * is the engine's `trimStack()` output (first 5 frames, no env values).
 */
export interface VertexErrorPayload {
    errorType: string;
    message: string;
    retryable: boolean;
    redactedStack?: string;
}
/**
 * Compact summary of a per-vertex input or output payload. Full payloads are
 * not persisted on this entity (see spec §8.4 Option C — full output payloads
 * remain on `FlowRun.result.outputs`). Only top-level keys + serialized byte
 * size live here for cheap dashboard aggregation.
 */
export interface VertexIOSummary {
    keys: string[];
    size: number;
}
/**
 * Skip context — only populated when status === SKIPPED or CACHED.
 * 'reused-from-prior-run' maps to status=CACHED in the consumer; everything
 * else maps to status=SKIPPED.
 */
export type VertexSkipReason = 'upstream-failed' | 'upstream-cancelled' | 'reused-from-prior-run';
/**
 * Durable per-vertex execution metadata for a single FlowRun. Populated by
 * the svc-side XREADGROUP consumer (`RunEventsConsumerService`) reading the
 * shared `kf:run-events` Redis stream. One row per (flowRunId, vertexId).
 *
 * Source of truth for status / timing / error / skip context — the existing
 * `FlowRun.result.outputs` jsonb remains canonical for full output payloads
 * (see spec §8.4 Option C).
 */
export declare class FlowRunVertexResult {
    flowRunVertexResultId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowRunId: string;
    flowRun: Relation<FlowRun>;
    vertexId: string;
    componentId: string;
    vendor: string | null;
    status: VertexResultStatusENUM;
    startedAt: Date | null;
    finishedAt: Date | null;
    durationMs: number | null;
    inputSummary: VertexIOSummary | null;
    outputSummary: VertexIOSummary | null;
    error: VertexErrorPayload | null;
    skipReason: VertexSkipReason | null;
    reusedFromRunId: string | null;
    eventSeq: string;
    createdAt: Date;
    updatedAt: Date | null;
    standardFields: StandardFields;
}
