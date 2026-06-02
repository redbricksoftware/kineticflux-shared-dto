var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BeforeInsert, Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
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
    inputPayload;
    // Full outputs returned by component.build(), post-stripHandleOutputs.
    // select:false prevents the list endpoint from loading TOAST pages.
    outputPayload;
    // Set when payload data is purged by the retention worker.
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
    eventSeq;
    // === Cost tracking — added 2026-05-21 ===
    inputTokens; // pg-bigint serialized as string
    outputTokens;
    cacheCreationTokens;
    cacheReadTokens;
    /** Authoritative for display. Computed locally from PricingCacheService — 1e-6 USD precision. */
    costMicros;
    /** token-svc usage_events.id. NULL when the token-svc record failed and retry cron has not yet succeeded. */
    usageEventId;
    modelSlug;
    providerSlug;
    /**
     * Original event.ts of the LLM call — used by the retry cron to pass the real
     * occurred-at to token-svc instead of the row's createdAt. NULL for rows that
     * predate the column.
     */
    usageOccurredAt;
    /**
     * Set of eventSeq values that have already contributed to tokens / cost.
     * Guards against Redis redelivery and lets Loop iterations sum cleanly.
     */
    appliedEventSeqs;
    createdAt;
    updatedAt;
    standardFields;
};
__decorate([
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
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "organization", void 0);
__decorate([
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "flowRunId", void 0);
__decorate([
    ManyToOne(() => FlowRun, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "flowRun", void 0);
__decorate([
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "vertexId", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "loopVertexId", void 0);
__decorate([
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "iterationIndex", void 0);
__decorate([
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "iterationTotal", void 0);
__decorate([
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "componentId", void 0);
__decorate([
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "componentVersion", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "vendor", void 0);
__decorate([
    Column({ type: 'enum', enum: VertexResultStatusENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "status", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "startedAt", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "finishedAt", void 0);
__decorate([
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "durationMs", void 0);
__decorate([
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "inputSummary", void 0);
__decorate([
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
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "error", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "skipReason", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "reusedFromRunId", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "eventSeq", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "inputTokens", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "outputTokens", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "cacheCreationTokens", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "cacheReadTokens", void 0);
__decorate([
    Column({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRunVertexResult.prototype, "costMicros", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "usageEventId", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "modelSlug", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "providerSlug", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "usageOccurredAt", void 0);
__decorate([
    Column({ type: 'bigint', array: true, nullable: false, default: () => "'{}'::bigint[]" }),
    __metadata("design:type", Array)
], FlowRunVertexResult.prototype, "appliedEventSeqs", void 0);
__decorate([
    CreateDateColumn({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], FlowRunVertexResult.prototype, "createdAt", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResult.prototype, "updatedAt", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], FlowRunVertexResult.prototype, "standardFields", void 0);
FlowRunVertexResult = __decorate([
    Entity('flow_run_vertex_results'),
    Index(['flowRunId', 'eventSeq']),
    Index(['organizationId', 'createdAt']),
    Index(['componentId', 'status', 'createdAt'])
    // Note: The unique constraint on (flowRunId, vertexId, iterationIndex) is created in a raw migration
    // using NULLS NOT DISTINCT so that NULL iterationIndex values (non-loop vertices) are treated
    // as equal for deduplication purposes.
    ,
    Index('idx_flow_run_vertex_result_run_vertex_iter', ['flowRunId', 'vertexId', 'iterationIndex'])
], FlowRunVertexResult);
export { FlowRunVertexResult };
