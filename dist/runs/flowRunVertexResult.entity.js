var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BeforeInsert, Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, UpdateDateColumn, } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { uuidv7 } from '../shared/uuid.js';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { FlowRun } from './flowRun.entity.js';
/**
 * Durable per-vertex execution metadata for a single FlowRun. Populated by
 * the svc-side XREADGROUP consumer (`RunEventsConsumerService`) reading the
 * shared `kf:run-events` Redis stream. One row per (flowRunId, vertexId).
 *
 * Source of truth for status / timing / error / skip context — the existing
 * `FlowRun.result.outputs` jsonb remains canonical for full output payloads
 * (see spec §8.4 Option C).
 */
let FlowRunVertexResult = class FlowRunVertexResult {
    flowRunVertexResultId;
    // PK strategy is uuidv7 to match FlowRun (time-ordered ids, better index
    // locality). The column's DB-side default is `uuidv7()` via
    // @PrimaryUuidV7Column; this BeforeInsert is the app-side fallback for the
    // path where TypeORM pre-assigns the id before INSERT, and MUST stay
    // consistent with FlowRun (previously diverged: it used randomUUID/uuidv4).
    ensureId() {
        if (!this.flowRunVertexResultId) {
            this.flowRunVertexResultId = uuidv7();
        }
    }
    organizationId;
    organization;
    flowRunId;
    flowRun;
    // Graph vertex id from flow.data — NOT a uuid. Vertex ids are author-assigned
    // strings in the flow's JSON DAG. Stored as text to match the source.
    vertexId;
    // Loop support — null for non-loop vertices.
    loopVertexId;
    iterationIndex;
    iterationTotal;
    /**
     * Dot-separated outer→inner loop iteration indices (e.g. `'2.0.7'` = iteration
     * 7 of the innermost loop, inside iteration 0 of its parent, inside iteration
     * 2 of the outermost). Null for non-loop vertices, and for rows written before
     * this column existed.
     *
     * Exists because `iterationIndex` alone cannot key a nested loop's rows: it
     * carries only the INNERMOST index, so (flowRunId, vertexId, iterationIndex)
     * recurs identically on every outer iteration and both writers (the
     * run-events Redis consumer and the payload-write HTTP path) converge their
     * upserts onto a single row, losing every iteration but one. The path is
     * injective for arbitrary nesting depth, so it discriminates them.
     *
     * `iterationIndex` STAYS — web still displays it next to `iterationTotal`.
     * Text (not FK/enum-typed), mirroring `vertexId`/`loopVertexId`.
     */
    loopIterationPath;
    // Manifest componentId at run time, e.g. 'slack.postMessage'. Captured here
    // (not joined live) because the manifest may evolve after the run completes.
    componentId;
    // Manifest version of the component this vertex ran (from the frozen
    // flowSnapshot node.data.componentVersion; absent ⇒ treated as 1, matching
    // the executor). Null only for events with no resolvable componentId.
    componentVersion;
    // Optional vendor extracted from componentId for cheap dashboard aggregation.
    // 'slack' for 'slack.postMessage'. The consumer splits at the first '.'.
    vendor;
    status;
    startedAt;
    finishedAt;
    durationMs;
    // Compact summary of the resolved input. NULL until the runner emits
    // inputSummary on vertex-started (see spec §10.2). Schema is here so the
    // consumer can persist it the moment the runner ships the field.
    inputSummary;
    // Compact summary of the output. Comes from the `vertex-built` event's
    // outputSummary. Full output payload remains on FlowRun.result.outputs.
    outputSummary;
    // Full resolved inputs passed to component.build(), post-Layer-3 redaction.
    // select:false prevents the list endpoint from loading TOAST pages.
    // DB-internal; not in API responses (select:false — loaded only by detail endpoints)
    inputPayload;
    // Full outputs returned by component.build(), post-stripHandleOutputs.
    // select:false prevents the list endpoint from loading TOAST pages.
    // DB-internal; not in API responses (select:false — loaded only by detail endpoints)
    outputPayload;
    // Set when payload data is purged by the retention worker.
    // DB-internal; not in API responses
    payloadPurgedAt;
    // null when status is BUILT, CACHED, or SKIPPED (without error). Populated
    // for FAILED, FAILED_HANDLED, TIMED_OUT, and CANCELLED-with-error.
    error;
    // Skip context — only populated when status === SKIPPED or CACHED.
    skipReason;
    reusedFromRunId;
    // Monotonic per-run sequence used for deterministic ordering of multiple
    // updates to the same row. Derived from the Redis stream entry id timestamp
    // portion (the `<ms>-<seq>` prefix split off the stream id). Strictly
    // increasing within a run. The read endpoint orders by this.
    // bigint is serialized as a string per pg-bigint convention.
    // DB-internal; not in API responses
    eventSeq;
    // === Cost tracking — added 2026-05-21 ===
    inputTokens; // pg-bigint serialized as string
    outputTokens;
    cacheCreationTokens;
    cacheReadTokens;
    /** Authoritative for display. Computed locally from PricingCacheService — 1e-6 USD precision. */
    costMicros;
    /** token-svc usage_events.id. NULL when the token-svc record failed and retry cron has not yet succeeded. */
    // DB-internal; not in API responses
    usageEventId;
    modelSlug;
    providerSlug;
    /**
     * Billing source of this vertex's usage (`ProviderSourceENUM`'s string
     * values; plain text column, not FK/enum-typed, mirroring
     * `modelSlug`/`providerSlug`). Written verbatim from the runner's wire event
     * alongside (not replacing) `modelSlug`/`providerSlug`, which billing-retry
     * paths keep reading unmasked regardless of this column's value.
     *
     * The three sources differ in who paid and how it is priced:
     *  - `'KF_TIER'` — kineticflux key, charged in flux credits at the published
     *    TIER rate rather than the provider's actual price.
     *  - `'BYO'`     — the org's own key. Credits waived; cost still recorded.
     *  - `'PLATFORM'` — kineticflux key, tier-less: cost recorded at the
     *    provider's ACTUAL price AND flux credits consumed.
     *
     * In practice only the first two ever land HERE. `'PLATFORM'` never travels
     * the runner→svc wire (see `LlmUsageWireDTO.providerSource`) — platform
     * funding is an svc-side concept on svc-originated token-svc posts, so no
     * producer writes it to this column today.
     *
     * NULL means UNKNOWN — a non-LLM vertex, or a row predating the column. It is
     * NOT an implicit `'BYO'`: readers must not infer a source from absence
     * (D2 ruling). Null rows go unmasked, which is acceptable pre-launch because
     * the DB is resettable.
     *
     * MASKING (SEC-B-01, security review, Flux B Task 21): read-side consumers
     * blank `modelSlug`/`providerSlug` on org-facing DTOs when this is
     * `'KF_TIER'`; the real served identity is disclosed only via the
     * TIER_MODEL_DISCLOSE-gated served-models endpoint. BYO rows stay unmasked —
     * the org already knows the vendor it paid.
     *
     * TRIPWIRE: that predicate is `=== 'KF_TIER'` (svc
     * `flowRunVertexResult.service.ts`, `maskServedIdentity`), narrower than
     * token-svc's, which the D3 ruling ("full mask everywhere", 2026-07-26)
     * widened to `tier_key IS NOT NULL OR provider_source = 'PLATFORM'` on all
     * three of its billing surfaces (token-svc `77780f6`, canonical predicate in
     * its `shared/served-identity-mask.helpers.ts`). The divergence is latent
     * ONLY because nothing writes `'PLATFORM'` here. The first producer that does
     * must widen this read path in the same commit, or org-facing run-audit rows
     * will disclose the real vendor/model for platform-funded calls.
     */
    providerSource;
    /**
     * Original event.ts of the LLM call — used by the retry cron to pass the real
     * occurred-at to token-svc instead of the row's createdAt. NULL for rows that
     * predate the column.
     */
    // DB-internal; not in API responses
    usageOccurredAt;
    /**
     * Set of eventSeq values that have already contributed to tokens / cost.
     * Guards against Redis redelivery and lets Loop iterations sum cleanly.
     */
    // DB-internal; not in API responses
    appliedEventSeqs;
    /**
     * Subset of `appliedEventSeqs` whose token-svc submission was PERMANENTLY
     * rejected (upstream_catalog_miss) or aged out of the retry window
     * (retry_age_out) and durably traced in dropped_llm_usage_records. The retry
     * cron + age-out belt skip these seqs and drain the row once every applied
     * seq is parked (or billed). ROULETTE-2B Task 8b.
     */
    parkedEventSeqs;
    /**
     * How many individual LLM usage records have been folded into this row's
     * token/cost columns, summed across every entry in `appliedEventSeqs`.
     *
     * This is the EXPLICIT replayability signal for the billing-retry paths
     * (ROULETTE-2B-FU(e)). A row can be replayed as a set of faithful per-record
     * token-svc submissions only when `recordCount === appliedEventSeqs.length`
     * — i.e. every applied event contributed exactly ONE record, so each seq's
     * body and its legacy per-record idempotency key can be rebuilt exactly. When
     * an event carried several distinct billable calls (RAG's embed + chat), the
     * row's tokens are a SUM across models with no single per-record body, and
     * re-submitting it under record 0's key is a double-bill.
     *
     * It replaces the previous INFERENCE from `modelSlug`/`providerSlug` being
     * null, which conflated "multi-record aggregate" with "legacy row that never
     * had the columns" and with "non-LLM vertex". 0 means "no LLM usage recorded,
     * or a row predating this column" — never assumed replayable.
     */
    // DB-internal; not in API responses
    recordCount;
    /**
     * Served-tier identity (ROULETTE-2B 8c). Populated on the upsert from the ingest
     * usage record for tier-routed calls, so cron/belt reject bodies can replay
     * KF_TIER usage faithfully (token-svc requires both when providerSource=KF_TIER).
     * Null for BYO / non-tier-routed / multi-record / legacy rows.
     */
    tierKey;
    tierVersion;
    createdAt;
    updatedAt;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Per-vertex result primary key (UUID v7).',
        example: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "flowRunVertexResultId", void 0);
__decorate([
    BeforeInsert(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FlowRunVertexResult.prototype, "ensureId", null);
__decorate([
    ApiProperty({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'FK to the parent FlowRun.',
        example: '018f1a2b-3c4d-7e5f-9a0b-1c2d3e4f5a6b',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "flowRunId", void 0);
__decorate([
    ManyToOne(() => FlowRun, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "flowRun", void 0);
__decorate([
    ApiProperty({
        description: 'Author-assigned vertex id from the flow DAG. NOT a UUID — a string from the graph JSON.',
        example: 'vertex-slack-post-1',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "vertexId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Parent loop vertex id when this result is from a loop iteration; null for non-loop vertices.',
        example: 'vertex-loop-1',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "loopVertexId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Zero-based iteration index within the loop; null for non-loop vertices.',
        example: 0,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "iterationIndex", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Total iteration count for the loop; null for non-loop vertices.',
        example: 5,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "iterationTotal", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Dot-separated outer→inner loop iteration indices, e.g. "2.0.7"; null for non-loop vertices or rows predating this column.',
        example: '2.0.7',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "loopIterationPath", void 0);
__decorate([
    ApiProperty({
        description: 'Manifest componentId at run time, e.g. "slack.postMessage". Frozen at execution time.',
        example: 'slack.postMessage',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "componentId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Manifest version of the component at execution time; null only for events with no resolvable componentId.',
        example: 1,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "componentVersion", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Vendor slug extracted from componentId (e.g. "slack" from "slack.postMessage"); null when not applicable.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "vendor", void 0);
__decorate([
    ApiProperty({
        description: 'Execution status of this vertex.',
        enum: VertexResultStatusENUM,
        enumName: 'VertexResultStatusENUM',
        example: VertexResultStatusENUM.BUILT,
    }),
    Column({ type: 'enum', enum: VertexResultStatusENUM, enumName: 'vertex_result_status_enum', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO timestamp when the vertex started executing; null until the runner emits vertex-started.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "startedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO timestamp when the vertex finished executing; null until the runner emits vertex-built or vertex-failed.',
        example: '2026-05-08T13:24:02.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "finishedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Wall-clock duration in milliseconds; null until both startedAt and finishedAt are known.',
        example: 2000,
        type: Number,
        nullable: true,
    })
    // P4: STORED generated column — Postgres computes this as
    // (EXTRACT(EPOCH FROM (finishedAt - startedAt)) * 1000)::int (null until both
    // timestamps are set). Defined in migration 1780235869000-DurationMsGeneratedColumn.
    // insert/update:false so TypeORM never writes it (a generated column rejects
    // writes). Previously an app-written column the RunEvents consumer always left
    // NULL — now derived deterministically, which also fixes the dashboard
    // p50-latency / runner-compute metrics that read it.
    ,
    Column({ type: 'int', nullable: true, insert: false, update: false }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "durationMs", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Compact summary of resolved inputs (top-level keys + byte size). Null until runner emits inputSummary.',
        type: 'object',
        additionalProperties: true,
        example: { keys: ['message', 'channel'], size: 128 },
        nullable: true,
    }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "inputSummary", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Compact summary of outputs (top-level keys + byte size). Full payload is on FlowRun.result.outputs.',
        type: 'object',
        additionalProperties: true,
        example: { keys: ['ok', 'ts'], size: 64 },
        nullable: true,
    }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "outputSummary", void 0);
__decorate([
    Column({ type: 'jsonb', nullable: true, select: false }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "inputPayload", void 0);
__decorate([
    Column({ type: 'jsonb', nullable: true, select: false }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "outputPayload", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "payloadPurgedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Error detail when the vertex failed; null for successful or skipped vertices.',
        type: 'object',
        additionalProperties: true,
        example: { errorType: 'ComponentExecutionError', code: 'RATE_LIMITED', message: 'Too many requests', retryable: true, userMessage: null },
        nullable: true,
    }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "error", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Reason this vertex was skipped or served from cache; null when not applicable.',
        type: String,
        example: 'upstream-failed',
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "skipReason", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'FlowRun id this vertex result was reused from (CACHED status); null when not a cache hit.',
        example: '018f1a2b-3c4d-7e5f-9b0c-1d2e3f4a5b6c',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "reusedFromRunId", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "eventSeq", void 0);
__decorate([
    ApiProperty({
        description: 'LLM input tokens consumed by this vertex in the run. pg-bigint serialized as string.',
        example: '1024',
        type: String,
    }),
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "inputTokens", void 0);
__decorate([
    ApiProperty({
        description: 'LLM output tokens produced by this vertex. pg-bigint serialized as string.',
        example: '256',
        type: String,
    }),
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "outputTokens", void 0);
__decorate([
    ApiProperty({
        description: 'Prompt-cache creation tokens consumed by this vertex. pg-bigint serialized as string.',
        example: '0',
        type: String,
    }),
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "cacheCreationTokens", void 0);
__decorate([
    ApiProperty({
        description: 'Prompt-cache read tokens consumed by this vertex. pg-bigint serialized as string.',
        example: '512',
        type: String,
    }),
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "cacheReadTokens", void 0);
__decorate([
    ApiProperty({
        description: 'Authoritative cost in microdollars (1e-6 USD), computed from PricingCacheService. pg-bigint serialized as string.',
        example: '3200',
        type: String,
    }),
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "costMicros", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "usageEventId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'LLM model slug used by this vertex, e.g. "claude-sonnet-4-6"; null for non-LLM vertices.',
        example: 'claude-sonnet-4-6',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "modelSlug", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'LLM provider slug used by this vertex, e.g. "anthropic"; null for non-LLM vertices.',
        example: 'anthropic',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "providerSlug", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Billing source of this vertex's usage: 'KF_TIER' (tier-priced, credits charged) or 'BYO' (org's own key, credits waived). " +
            "ProviderSourceENUM's third member 'PLATFORM' never reaches this column — it does not travel the runner wire. " +
            'Null means unknown: a non-LLM vertex or a row predating the column, never an implicit BYO.',
        example: 'KF_TIER',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "providerSource", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "usageOccurredAt", void 0);
__decorate([
    Column({ type: 'bigint', array: true, nullable: false, default: () => "'{}'::bigint[]" }),
    __metadata("design:type", Array)
], FlowRunVertexResult.prototype, "appliedEventSeqs", void 0);
__decorate([
    Column({ type: 'bigint', array: true, nullable: false, default: () => "'{}'::bigint[]" }),
    __metadata("design:type", Array)
], FlowRunVertexResult.prototype, "parkedEventSeqs", void 0);
__decorate([
    Column({ type: 'integer', nullable: false, default: 0 }),
    __metadata("design:type", Number)
], FlowRunVertexResult.prototype, "recordCount", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "tierKey", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "tierVersion", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp when this vertex result row was created.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], FlowRunVertexResult.prototype, "createdAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO timestamp of the most recent update to this vertex result; null for rows not yet updated.',
        example: '2026-05-08T13:24:02.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    })
    // shared-dto-9: @UpdateDateColumn so TypeORM auto-stamps this on any ORM
    // save()/update(). The svc consumer's raw-SQL upsert path sets "updatedAt" =
    // NOW() explicitly (TypeORM lifecycle columns do NOT fire on raw queries), so
    // that path is unaffected; this keeps the entity definition correct for any
    // ORM write and removes the need to manually assign updatedAt there.
    ,
    UpdateDateColumn({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "updatedAt", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], FlowRunVertexResult.prototype, "standardFields", void 0);
FlowRunVertexResult = __decorate([
    Entity('flow_run_vertex_results')
    // FK-cascade coverage (shared-dto-6, verified 2026-06-04): the `flowRunId`
    // FK (onDelete: CASCADE) needs an index whose LEADING column is `flowRunId`
    // for the child-table cascade scan. The `(flowRunId, eventSeq)` composite
    // below satisfies this — `EXPLAIN` of `WHERE "flowRunId" = $1` chooses
    // `Index ... Scan using ..._flowRunId_eventSeq_idx`. No standalone
    // `flowRunId` index is required (it would be redundant).
    ,
    Index(['flowRunId', 'eventSeq']),
    Index(['organizationId', 'createdAt']),
    Index(['componentId', 'status', 'createdAt'])
    // Neither (flowRunId, vertexId, iterationIndex) nor (flowRunId, vertexId,
    // loopIterationPath) has a unique constraint — both are plain, non-unique btree
    // indexes for lookup performance only. The table is PARTITION BY RANGE
    // ("createdAt") and Postgres cannot enforce uniqueness that excludes the
    // partition key, so a true global unique/exclusion constraint on either triple
    // is impossible here.
    //
    // `loopIterationPath` is the writers' convergence key (R2). Both the run-events
    // Redis consumer and the payload-write HTTP path derive it through svc's shared
    // `resolveLoopIterationPath`, then converge on one row best-effort via a
    // NULL-safe SELECT-then-INSERT/UPDATE; under a genuine concurrent SELECT-miss
    // race, duplicate rows can still persist. `iterationIndex` is NOT the key — it
    // carries only the innermost loop's index, so under nested loops the same triple
    // recurs on every outer iteration. Its index stays because `findPayload` falls
    // back to it whenever a caller supplies no path, which is every client today.
    //
    // Consumers tolerate the residual duplicates: `findPayload` orders to prefer the
    // payload-bearing row, and migration 1780320000000 heals existing ones. CAVEAT
    // for client-side dedup: since R2, multiple rows can legitimately share a
    // (vertexId, iterationIndex) — they are distinct nested-loop iterations, not
    // duplicates. Dedup by loopIterationPath once the read DTO carries it.
    ,
    Index('idx_flow_run_vertex_result_run_vertex_iter', ['flowRunId', 'vertexId', 'iterationIndex'])
    // Created by svc migration 1780400000000-AddFlowRunVertexResultLoopIterationPath.
    // Declared here so the entity and the live schema agree.
    ,
    Index('idx_flow_run_vertex_result_run_vertex_path', ['flowRunId', 'vertexId', 'loopIterationPath'])
], FlowRunVertexResult);
export { FlowRunVertexResult };
