import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
import type {
  VertexErrorPayload,
  VertexIOSummary,
  VertexSkipReason,
} from './flowRunVertexResult.entity.js';

/**
 * Wire DTO for `GET /organizations/:orgId/runs/:flowRunId/vertex-results`.
 * Mirrors the entity field-for-field with timestamps serialized as ISO strings.
 */
export class FlowRunVertexResultDTO {
  @ApiProperty({ format: 'uuid' })
  flowRunVertexResultId!: string;

  @ApiProperty({ format: 'uuid' })
  organizationId!: string;

  @ApiProperty({ format: 'uuid' })
  flowRunId!: string;

  @ApiProperty({ description: 'Author-assigned vertex id from the flow DAG' })
  vertexId!: string;

  @ApiPropertyOptional({ description: 'Loop vertex that owns this iteration; null for non-loop vertices', nullable: true })
  loopVertexId!: string | null;

  @ApiPropertyOptional({ description: 'Zero-based iteration index within the loop; null for non-loop vertices', nullable: true, type: Number })
  iterationIndex!: number | null;

  @ApiPropertyOptional({ description: 'Total iterations in the loop run; null for non-loop vertices', nullable: true, type: Number })
  iterationTotal!: number | null;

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
  @ApiPropertyOptional({
    description:
      'Dot-separated outer→inner loop iteration indices, e.g. "2.0.7"; null for non-loop vertices or rows predating the column. ' +
      'Dedup nested-loop iterations by this, NOT by iterationIndex.',
    example: '2.0.7',
    type: String,
    nullable: true,
  })
  loopIterationPath?: string | null;

  @ApiProperty({ description: 'Manifest componentId at run time, e.g. "slack.postMessage"' })
  componentId!: string;

  @ApiPropertyOptional({ description: 'Vendor extracted from componentId, e.g. "slack"', nullable: true })
  vendor!: string | null;

  @ApiProperty({ enum: VertexResultStatusENUM })
  status!: VertexResultStatusENUM;

  @ApiPropertyOptional({ type: String, nullable: true, format: 'date-time' })
  startedAt!: string | null;

  @ApiPropertyOptional({ type: String, nullable: true, format: 'date-time' })
  finishedAt!: string | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  durationMs!: number | null;

  @ApiPropertyOptional({ type: Object, nullable: true })
  inputSummary!: VertexIOSummary | null;

  @ApiPropertyOptional({ type: Object, nullable: true })
  outputSummary!: VertexIOSummary | null;

  @ApiPropertyOptional({ type: Object, nullable: true })
  error!: VertexErrorPayload | null;

  @ApiPropertyOptional({ type: String, nullable: true })
  skipReason!: VertexSkipReason | null;

  @ApiPropertyOptional({ type: String, nullable: true, format: 'uuid' })
  reusedFromRunId!: string | null;

  @ApiProperty({ description: 'Monotonic per-run sequence; ORDER BY this for deterministic ordering' })
  eventSeq!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt!: string;

  // === Cost tracking fields (added 2026-05-21) ===

  @ApiProperty({ type: String, example: '0', description: 'LLM input tokens consumed (bigint serialized as string)' })
  inputTokens!: string;

  @ApiProperty({ type: String, example: '0', description: 'LLM output tokens consumed (bigint serialized as string)' })
  outputTokens!: string;

  @ApiProperty({ type: String, example: '0', description: 'Prompt cache creation tokens (bigint serialized as string)' })
  cacheCreationTokens!: string;

  @ApiProperty({ type: String, example: '0', description: 'Prompt cache read tokens (bigint serialized as string)' })
  cacheReadTokens!: string;

  @ApiProperty({ type: String, example: '0', description: 'Total cost in micros-USD (bigint serialized as string; 1e-6 USD precision)' })
  costMicros!: string;

  @ApiPropertyOptional({ type: Number, example: 0, description: 'How many model calls of this vertex have a price that is not known. When it is not 0, costMicros is only the known part of the cost. Absent from an older svc.' })
  unpricedCallCount?: number;

  @ApiPropertyOptional({ type: String, format: 'uuid', nullable: true, description: 'token-svc usage_events.id; null when the record has not yet been confirmed by token-svc' })
  usageEventId!: string | null;

  @ApiPropertyOptional({ type: String, nullable: true, description: 'LLM model slug at time of call, e.g. "claude-sonnet-5-6"' })
  modelSlug!: string | null;

  @ApiPropertyOptional({ type: String, nullable: true, description: 'LLM provider slug at time of call, e.g. "anthropic"' })
  providerSlug!: string | null;

  // NOTE: `providerSource` is intentionally NOT a field on this wire DTO. It
  // exists on the entity so the read-side service can decide whether to mask
  // modelSlug/providerSlug — the source flag itself must never reach an
  // org-facing client (that would defeat the point of masking). See
  // FlowRunVertexResult.providerSource's doc comment (SEC-B-01).

  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true, description: 'Original timestamp of the LLM call; null for rows predating the column' })
  usageOccurredAt!: string | null;

  @ApiPropertyOptional({ description: 'When payload data was purged by retention worker', type: String, format: 'date-time', nullable: true })
  payloadPurgedAt?: string | null;
}
