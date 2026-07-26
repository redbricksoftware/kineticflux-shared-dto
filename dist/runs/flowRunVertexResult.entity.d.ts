import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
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
export type VertexSkipReason = 'upstream-failed' | 'upstream-cancelled' | 'reused-from-prior-run' | 'conditional-branch-not-taken';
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
    ensureId(): void;
    organizationId: string;
    organization: Relation<Organization>;
    flowRunId: string;
    flowRun: Relation<FlowRun>;
    vertexId: string;
    loopVertexId: string | null;
    iterationIndex: number | null;
    iterationTotal: number | null;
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
    loopIterationPath: string | null;
    componentId: string;
    componentVersion: number | null;
    vendor: string | null;
    status: VertexResultStatusENUM;
    startedAt: Date | null;
    finishedAt: Date | null;
    durationMs: number | null;
    inputSummary: VertexIOSummary | null;
    outputSummary: VertexIOSummary | null;
    inputPayload: Record<string, unknown> | null;
    outputPayload: Record<string, unknown> | null;
    payloadPurgedAt: Date | null;
    error: VertexErrorPayload | null;
    skipReason: VertexSkipReason | null;
    reusedFromRunId: string | null;
    eventSeq: string;
    inputTokens: string;
    outputTokens: string;
    cacheCreationTokens: string;
    cacheReadTokens: string;
    /** Authoritative for display. Computed locally from PricingCacheService — 1e-6 USD precision. */
    costMicros: string;
    /** token-svc usage_events.id. NULL when the token-svc record failed and retry cron has not yet succeeded. */
    usageEventId: string | null;
    modelSlug: string | null;
    providerSlug: string | null;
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
    providerSource: string | null;
    /**
     * Original event.ts of the LLM call — used by the retry cron to pass the real
     * occurred-at to token-svc instead of the row's createdAt. NULL for rows that
     * predate the column.
     */
    usageOccurredAt: Date | null;
    /**
     * Set of eventSeq values that have already contributed to tokens / cost.
     * Guards against Redis redelivery and lets Loop iterations sum cleanly.
     */
    appliedEventSeqs: string[];
    /**
     * Subset of `appliedEventSeqs` whose token-svc submission was PERMANENTLY
     * rejected (upstream_catalog_miss) or aged out of the retry window
     * (retry_age_out) and durably traced in dropped_llm_usage_records. The retry
     * cron + age-out belt skip these seqs and drain the row once every applied
     * seq is parked (or billed). ROULETTE-2B Task 8b.
     */
    parkedEventSeqs: string[];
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
    recordCount: number;
    /**
     * Served-tier identity (ROULETTE-2B 8c). Populated on the upsert from the ingest
     * usage record for tier-routed calls, so cron/belt reject bodies can replay
     * KF_TIER usage faithfully (token-svc requires both when providerSource=KF_TIER).
     * Null for BYO / non-tier-routed / multi-record / legacy rows.
     */
    tierKey: string | null;
    tierVersion: string | null;
    createdAt: Date;
    updatedAt: Date | null;
    standardFields: StandardFields;
}
