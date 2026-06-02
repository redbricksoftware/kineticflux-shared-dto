import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { uuidv7 } from '../shared/uuid.js';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { FlowRun } from './flowRun.entity.js';

/**
 * Single-line, sanitized error summary persisted on a per-vertex result row.
 * `errorType` is the engine's classification ('ComponentExecutionError',
 * 'TimeoutError', 'AbortError', 'Unknown'). `redactedStack` is optional and
 * is the engine's `trimStack()` output (first 5 frames, no env values).
 */
export interface VertexErrorPayload {
  errorType: string;
  code: string | null;
  message: string;
  retryable: boolean;
  userMessage: string | null;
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
export type VertexSkipReason =
  | 'upstream-failed'
  | 'upstream-cancelled'
  | 'reused-from-prior-run'
  | 'conditional-branch-not-taken';

/**
 * Durable per-vertex execution metadata for a single FlowRun. Populated by
 * the svc-side XREADGROUP consumer (`RunEventsConsumerService`) reading the
 * shared `kf:run-events` Redis stream. One row per (flowRunId, vertexId).
 *
 * Source of truth for status / timing / error / skip context — the existing
 * `FlowRun.result.outputs` jsonb remains canonical for full output payloads
 * (see spec §8.4 Option C).
 */
@Entity('flow_run_vertex_results')
@Index(['flowRunId', 'eventSeq'])
@Index(['organizationId', 'createdAt'])
@Index(['componentId', 'status', 'createdAt'])
// Note: The unique constraint on (flowRunId, vertexId, iterationIndex) is created in a raw migration
// using NULLS NOT DISTINCT so that NULL iterationIndex values (non-loop vertices) are treated
// as equal for deduplication purposes.
@Index('idx_flow_run_vertex_result_run_vertex_iter', ['flowRunId', 'vertexId', 'iterationIndex'])
export class FlowRunVertexResult {
  @PrimaryUuidV7Column()
  flowRunVertexResultId: string;

  // PK strategy is uuidv7 to match FlowRun (time-ordered ids, better index
  // locality). The column's DB-side default is `uuidv7()` via
  // @PrimaryUuidV7Column; this BeforeInsert is the app-side fallback for the
  // path where TypeORM pre-assigns the id before INSERT, and MUST stay
  // consistent with FlowRun (previously diverged: it used randomUUID/uuidv4).
  @BeforeInsert()
  ensureId() {
    if (!this.flowRunVertexResultId) {
      this.flowRunVertexResultId = uuidv7();
    }
  }

  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ type: 'uuid', nullable: false })
  flowRunId: string;

  @ManyToOne(() => FlowRun, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowRunId', referencedColumnName: 'flowRunId' })
  flowRun: Relation<FlowRun>;

  // Graph vertex id from flow.data — NOT a uuid. Vertex ids are author-assigned
  // strings in the flow's JSON DAG. Stored as text to match the source.
  @Column({ type: 'text', nullable: false })
  vertexId: string;

  // Loop support — null for non-loop vertices.
  @Column({ type: 'text', nullable: true })
  loopVertexId: string | null;

  @Column({ type: 'int', nullable: true })
  iterationIndex: number | null;

  @Column({ type: 'int', nullable: true })
  iterationTotal: number | null;

  // Manifest componentId at run time, e.g. 'slack.postMessage'. Captured here
  // (not joined live) because the manifest may evolve after the run completes.
  @Column({ type: 'text', nullable: false })
  componentId: string;

  // Manifest version of the component this vertex ran (from the frozen
  // flowSnapshot node.data.componentVersion; absent ⇒ treated as 1, matching
  // the executor). Null only for events with no resolvable componentId.
  @Column({ type: 'int', nullable: true })
  componentVersion: number | null;

  // Optional vendor extracted from componentId for cheap dashboard aggregation.
  // 'slack' for 'slack.postMessage'. The consumer splits at the first '.'.
  @Column({ type: 'text', nullable: true })
  vendor: string | null;

  @Column({ type: 'enum', enum: VertexResultStatusENUM, nullable: false })
  status: VertexResultStatusENUM;

  @Column({ type: 'timestamptz', nullable: true })
  startedAt: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  finishedAt: Date | null;

  @Column({ type: 'int', nullable: true })
  durationMs: number | null;

  // Compact summary of the resolved input. NULL until the runner emits
  // inputSummary on vertex-started (see spec §10.2). Schema is here so the
  // consumer can persist it the moment the runner ships the field.
  @Column({ type: 'jsonb', nullable: true })
  inputSummary: VertexIOSummary | null;

  // Compact summary of the output. Comes from the `vertex-built` event's
  // outputSummary. Full output payload remains on FlowRun.result.outputs.
  @Column({ type: 'jsonb', nullable: true })
  outputSummary: VertexIOSummary | null;

  // Full resolved inputs passed to component.build(), post-Layer-3 redaction.
  // select:false prevents the list endpoint from loading TOAST pages.
  @Column({ type: 'jsonb', nullable: true, select: false })
  inputPayload: Record<string, unknown> | null;

  // Full outputs returned by component.build(), post-stripHandleOutputs.
  // select:false prevents the list endpoint from loading TOAST pages.
  @Column({ type: 'jsonb', nullable: true, select: false })
  outputPayload: Record<string, unknown> | null;

  // Set when payload data is purged by the retention worker.
  @Column({ type: 'timestamptz', nullable: true })
  payloadPurgedAt: Date | null;

  // null when status is BUILT, CACHED, or SKIPPED (without error). Populated
  // for FAILED, FAILED_HANDLED, TIMED_OUT, and CANCELLED-with-error.
  @Column({ type: 'jsonb', nullable: true })
  error: VertexErrorPayload | null;

  // Skip context — only populated when status === SKIPPED or CACHED.
  @Column({ type: 'text', nullable: true })
  skipReason: VertexSkipReason | null;

  @Column({ type: 'uuid', nullable: true })
  reusedFromRunId: string | null;

  // Monotonic per-run sequence used for deterministic ordering of multiple
  // updates to the same row. Derived from the Redis stream entry id timestamp
  // portion (the `<ms>-<seq>` prefix split off the stream id). Strictly
  // increasing within a run. The read endpoint orders by this.
  // bigint is serialized as a string per pg-bigint convention.
  @Column({ type: 'bigint', nullable: false })
  eventSeq: string;

  // === Cost tracking — added 2026-05-21 ===

  @Column({ type: 'bigint', nullable: false, default: 0 })
  inputTokens: string;          // pg-bigint serialized as string

  @Column({ type: 'bigint', nullable: false, default: 0 })
  outputTokens: string;

  @Column({ type: 'bigint', nullable: false, default: 0 })
  cacheCreationTokens: string;

  @Column({ type: 'bigint', nullable: false, default: 0 })
  cacheReadTokens: string;

  /** Authoritative for display. Computed locally from PricingCacheService — 1e-6 USD precision. */
  @Column({ type: 'bigint', nullable: false, default: 0 })
  costMicros: string;

  /** token-svc usage_events.id. NULL when the token-svc record failed and retry cron has not yet succeeded. */
  @Column({ type: 'uuid', nullable: true })
  usageEventId: string | null;

  @Column({ type: 'text', nullable: true })
  modelSlug: string | null;

  @Column({ type: 'text', nullable: true })
  providerSlug: string | null;

  /**
   * Original event.ts of the LLM call — used by the retry cron to pass the real
   * occurred-at to token-svc instead of the row's createdAt. NULL for rows that
   * predate the column.
   */
  @Column({ type: 'timestamptz', nullable: true })
  usageOccurredAt: Date | null;

  /**
   * Set of eventSeq values that have already contributed to tokens / cost.
   * Guards against Redis redelivery and lets Loop iterations sum cleanly.
   */
  @Column({ type: 'bigint', array: true, nullable: false, default: () => "'{}'::bigint[]" })
  appliedEventSeqs: string[];

  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt: Date;

  @Column({ type: 'timestamptz', nullable: true })
  updatedAt: Date | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
