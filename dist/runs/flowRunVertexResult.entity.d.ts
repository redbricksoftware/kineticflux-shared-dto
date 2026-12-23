import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { FlowRun } from './flowRun.entity.js';
/**
 * Single-line, sanitized error summary persisted on a per-vertex result row.
 * `errorType` is the engine's classification ('ComponentExecutionError',
 * 'TimeoutError', 'AbortError', 'Unknown').
 *
 * NOTE: there is intentionally NO stack field. The engine's `trimStack()`
 * output (runner `worker/handler.ts`) is only ever attached to the runner's
 * own structured logs — it is NEVER persisted onto this payload. A prior
 * `redactedStack?: string` field was declared but never written by any
 * producer (runner or svc) and never read by any consumer; it was dropped
 * (flowrunverte-1-4) as dead, misleading metadata.
 */
export interface VertexErrorPayload {
    errorType: string;
    code: string | null;
    message: string;
    retryable: boolean;
    userMessage: string | null;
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
    /** Counted like the tokens, once for each applied event. */
    unpricedCallCount: number;
    /** token-svc usage_events.id. NULL when the token-svc record failed and retry cron has not yet succeeded. */
    usageEventId: string | null;
    modelSlug: string | null;
    providerSlug: string | null;
    /**
     * Billing source of this vertex's usage — `'KF_TIER'` or `'BYO'`
     * (`ProviderSourceENUM`'s string values; plain text column, not FK/enum-typed,
     * mirroring `modelSlug`/`providerSlug`). Null for non-LLM vertices AND for
     * rows written before this column existed.
     * Written verbatim from the runner's wire event alongside (not replacing)
     * `modelSlug`/`providerSlug`, which billing-retry paths keep reading
     * unmasked regardless of this column's value. Read-side consumers mask
     * `modelSlug`/`providerSlug` on org-facing DTOs when this is `'KF_TIER'` —
     * the real served identity is disclosed only via the TIER_MODEL_DISCLOSE
     * -gated served-models endpoint. (SEC-B-01, security review, Flux B Task 21)
     *
     * On THIS column null means UNKNOWN, and nothing more. Such rows go unmasked,
     * but that is reader behavior falling through a `=== 'KF_TIER'` test — it is
     * NOT an implicit `'BYO'`, and no reader may treat absence as a billing
     * claim about who paid (D2 ruling). Acceptable pre-launch either way, since
     * the DB is resettable. Do not confuse this with the WIRE-level default,
     * where an absent `LlmUsageWireDTO.providerSource` genuinely does become
     * `'BYO'` on svc's post to token-svc — a different surface, documented there.
     *
     * `ProviderSourceENUM.PLATFORM` is deliberately absent from that mask
     * condition, and its absence is a fact about the writer, not an exemption.
     * PLATFORM cannot reach this column: it is written verbatim from
     * `LlmUsageWireDTO.providerSource`, whose only producer is the runner's
     * `TierLlmClient` (hardcoded `'KF_TIER'`), and the sole PLATFORM caller
     * (auto-diagnosis) posts to token-svc directly without writing vertex rows.
     * SEC-B-01's rationale WOULD cover PLATFORM — it is served on a kineticflux
     * key just as tier rows are — so if any writer ever begins stamping PLATFORM
     * here, extend the mask condition in the same commit. Where PLATFORM does
     * land at rest is token-svc's `usage_events.provider_source`; masking on that
     * surface is tracked separately.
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
     *
     * flowrunverte-1-3: `select: false` (defense-in-depth). This IS the KF-tier
     * served identity — the very thing svc `toDTO` deliberately OMITS from
     * org-facing DTOs (SEC-B-01). Keeping it out of default hydration ensures a
     * future raw-entity read endpoint cannot accidentally leak it. This is SAFE:
     * every svc reader of these columns selects them EXPLICITLY, and TypeORM
     * re-includes a `select:false` column whenever it is named explicitly —
     *   • `usage-retry-reconciler.service` — `find({ select: { tierKey: true,
     *     tierVersion: true, ... } })` (explicit object select → column emitted);
     *   • `usage-event-retry.schedule` — raw SQL with an explicit column list
     *     (raw SQL ignores ORM select metadata entirely);
     *   • `flowRunVertexResult.service` upsert — raw SQL, likewise explicit.
     * No reader relies on DEFAULT hydration of these two columns (svc `toDTO`
     * never touches them). Retry/debug paths that need them use `addSelect`/
     * explicit select as above. Mirrors `inputPayload`/`outputPayload`'s select:false.
     */
    tierKey: string | null;
    tierVersion: string | null;
    createdAt: Date;
    updatedAt: Date | null;
    standardFields: StandardFields;
}
