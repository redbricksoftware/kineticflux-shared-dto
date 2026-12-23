// SSE wire format for per-vertex run events. Stable contract — once flows
// are running in production, changes here ripple to every web client.

import type { ConnectorApiCallWireDTO } from './connectorApiCallWire.dto.js';

export type RunEventCategory = 'terminal' | 'content';

export type ContentBlockErrorReason =
  | 'cancelled'
  | 'parsing-error'
  | 'tool-error'
  | 'unknown';

/**
 * Marks what was too large for the live view of a run: only a part of it was sent. The whole
 * block is in the trace of the steps after the run; nothing keeps the whole log line.
 */
export interface ShortenedForViewers {
  originalBytes: number;
}

export type ContentBlock = { shortened?: ShortenedForViewers } & (
  | { type: 'text-delta';   text: string }
  | { type: 'tool-use';     toolCallId: string; toolName: string; toolInput: unknown }
  | { type: 'tool-result';  toolCallId: string; output?: unknown; isError?: boolean; durationMs?: number }
  | { type: 'error';        message: string; reason: ContentBlockErrorReason }
  | { type: 'custom';       rendererHint: string; payload: Record<string, unknown> }
);

export type VertexContentBlockEvent = {
  type: 'vertex-content-block';
  category: 'content';
  runId: string;
  vertexId: string;
  ts: string;
  block: ContentBlock;
  sessionId?: string;
  agentDepth?: number;
};

export interface LlmUsageWireDTO {
  inputTokens: number;
  outputTokens: number;
  cacheCreationTokens?: number;
  cacheReadTokens?: number;
  /** Provider slug, e.g. 'anthropic' — pass-through to token-svc `llm` field. */
  provider: string;
  /** Model slug, e.g. 'claude-sonnet-5-6' — pass-through to token-svc `model` field. */
  model: string;
  /**
   * Audio duration in seconds — populated by speech-to-text records. STT bills
   * per audio-second rather than per token, so `inputTokens`/`outputTokens` are
   * 0 and this carries the billable unit. token-svc costs it via the model's
   * per-second rate. Omitted for token-billed records.
   */
  durationSec?: number;
  /**
   * Character count — populated by text-to-speech records. TTS bills per
   * character; `inputTokens`/`outputTokens` are 0 and this carries the billable
   * unit. token-svc costs it via the model's per-character rate. Omitted for
   * token-billed records.
   */
  characterCount?: number;
  /**
   * Billing source stamped by the runner from the actual-served candidate
   * (`TierLlmClient.provider`/`.model` after failover). On THIS wire the value
   * is `'KF_TIER'` or absent — nothing else. `TierLlmClient` is the only
   * producer and hardcodes `'KF_TIER'`; a BYO client omits the field, and svc
   * defaults an absent value to `'BYO'`.
   *
   * `ProviderSourceENUM.PLATFORM` MUST NOT appear here. Platform-funded usage
   * is svc-originated (auto-diagnosis posts straight to token-svc and writes no
   * vertex rows), and unlike the other two members PLATFORM CONSUMES credits at
   * the provider's actual cost — so a value accepted off this wire would bill an
   * org for spend its own key already paid for. A kineticflux-funded call that
   * reaches the runner is by definition tier-routed, so the runner has no
   * legitimate PLATFORM case.
   *
   * Plain `string` here (not `ProviderSourceENUM`) to keep this wire type free
   * of the token-svc enum import; svc maps it onto
   * `PostAdminUsageDTO.providerSource`, defaulting to `'BYO'` when absent.
   */
  providerSource?: string;
  /**
   * Capability tier key (e.g. `'FOCUS'`) charged when
   * `providerSource === 'KF_TIER'`. Plain `string` for the same reason as
   * `providerSource`; maps onto `PostAdminUsageDTO.tierKey`.
   */
  tierKey?: string;
  /** Published tier-rate version, e.g. `'1.0'`. Maps onto `PostAdminUsageDTO.tierVersion`. */
  tierVersion?: string;
}

/**
 * Diagnostic record for one LLM-usage record the engine could NOT emit as a
 * billable line item because it lacked `provider`/`model`. Carries everything
 * about the dropped record EXCEPT the missing provider/model, plus the vertex
 * context the executor stamps at emit time. Persisted by svc for per-run and
 * per-org reconciliation. See spec 2026-07-10-metering-silent-drop-observability.
 */
export interface DroppedLlmUsageWireDTO {
  vertexId: string;
  componentType: string;
  /** Index within this vertex's dropped list; (flowRunId, vertexId, dropSeq) is a stable idempotency key. */
  dropSeq: number;
  reason: 'missing-provider-or-model';
  inputTokens: number;
  outputTokens: number;
  cacheCreationTokens?: number;
  cacheReadTokens?: number;
  durationSec?: number;
  characterCount?: number;
  /** ISO-8601 timestamp the record was dropped. */
  occurredAt: string;
}

export const RUN_EVENT_TYPES = [
  'run-started',
  'vertex-started',
  'vertex-retrying',
  'vertex-built',
  'vertex-failed',
  'vertex-failed-handled',
  'vertex-cancelled',
  'vertex-skipped',
  'loop-iteration-started',
  'loop-iteration-finished',
  'run-finished',
  'log',
  'log_truncated',
  'vertex-content-block',
] as const;
export type RunEventType = typeof RUN_EVENT_TYPES[number];

export interface RunErrorSummary {
  errorType: string;
  code: string | null;
  message: string;
  retryable: boolean;
  userMessage: string | null;
}

export interface VertexOutputSummary {
  keys: string[];          // top-level output keys for the canvas to surface
  size: number;            // serialized byte length, capped to a sentinel value
}

/**
 * Optional fields populated on per-vertex events when the vertex executes
 * inside a Loop body. The presence of `loopVertexId` is the run viewer's
 * signal that this vertex's event belongs to a collapsed loop group.
 *
 * See: meta/docs/superpowers/specs/2026-05-08-loop-component-design.md §3.5
 */
export interface LoopIterationFields {
  loopVertexId?: string;
  iterationIndex?: number;
  iterationTotal?: number;
  /**
   * Dot-separated outer→inner loop iteration indices (e.g. `'2.0.7'`); matches
   * `/^\d+(\.\d+)*$/`. Absent for non-loop vertices and for runners predating
   * the field.
   *
   * The Run Audit upsert-key discriminator. `iterationIndex` cannot fill that
   * role — only the INNERMOST index travels on it, so under nested loops the
   * same (flowRunId, vertexId, iterationIndex) triple recurs on every outer
   * iteration and svc's two writers collapse distinct iterations onto one row.
   * The path is injective for arbitrary nesting depth.
   *
   * `iterationIndex` STAYS — it is still web's display value alongside
   * `iterationTotal`. Additive, not a replacement.
   */
  loopIterationPath?: string;
}

// See kineticflux-meta docs/imported/shared-dto/run-model-notes.md#ts-wire-type for the ts string/number inconsistency.
export type RunEvent =
  | ({ type: 'run-started';            runId: string; ts: string } & { category: 'terminal' })
  | (({ type: 'vertex-started';         runId: string; vertexId: string; ts: string } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-retrying';        runId: string; vertexId: string; ts: string;
                                      attempt: number;   // the attempt that just FAILED (1-based)
                                      maxTries: number;  // total attempts budgeted (clamped)
                                      error: RunErrorSummary } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-built';           runId: string; vertexId: string; ts: string;
                                      outputSummary?: VertexOutputSummary;
                                      usage?: LlmUsageWireDTO[];
                                      droppedUsage?: DroppedLlmUsageWireDTO[];
                                      connectorApiCalls?: ConnectorApiCallWireDTO[] } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-failed';          runId: string; vertexId: string; ts: string;
                                      error: RunErrorSummary;
                                      usage?: LlmUsageWireDTO[];
                                      droppedUsage?: DroppedLlmUsageWireDTO[];
                                      connectorApiCalls?: ConnectorApiCallWireDTO[] } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-failed-handled';  runId: string; vertexId: string; ts: string;
                                      error: RunErrorSummary;
                                      usage?: LlmUsageWireDTO[];
                                      droppedUsage?: DroppedLlmUsageWireDTO[];
                                      connectorApiCalls?: ConnectorApiCallWireDTO[] } & LoopIterationFields) & { category: 'terminal' })
  // What the step was billed before the cancellation reached it (D28).
  | (({ type: 'vertex-cancelled';       runId: string; vertexId: string; ts: string;
                                      usage?: LlmUsageWireDTO[];
                                      droppedUsage?: DroppedLlmUsageWireDTO[];
                                      connectorApiCalls?: ConnectorApiCallWireDTO[] } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-skipped';         runId: string; vertexId: string; ts: string;
                                      reason: 'upstream-failed' | 'upstream-cancelled' | 'reused-from-prior-run' | 'conditional-branch-not-taken';
                                      reusedFromRunId?: string } & LoopIterationFields) & { category: 'terminal' })
  // loopIterationPath is optional on these two (unlike the required
  // iterationIndex/iterationTotal) so a runner predating the field still
  // type-checks — see LoopIterationFields.loopIterationPath.
  | ({ type: 'loop-iteration-started';  runId: string; loopVertexId: string;
                                      iterationIndex: number; iterationTotal: number;
                                      loopIterationPath?: string; ts: string } & { category: 'terminal' })
  | ({ type: 'loop-iteration-finished'; runId: string; loopVertexId: string;
                                      iterationIndex: number; iterationTotal: number;
                                      loopIterationPath?: string;
                                      status: 'BUILT' | 'FAILED' | 'CANCELLED'; ts: string } & { category: 'terminal' })
  | ({ type: 'run-finished';           runId: string; ts: string;
                                      status: 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'CANCELLED' } & { category: 'terminal' })
  // TODO(wire-ts-type): ts is number (epoch ms) here vs string on terminal variants — see kineticflux-meta docs/imported/shared-dto/run-model-notes.md#ts-wire-type
  | ({ type: 'log'; runId: string; vertexId: string; level: 'debug' | 'info' | 'warn' | 'error'; message: string; meta?: Record<string, unknown>; shortened?: ShortenedForViewers; ts: number } & { category: 'content' })
  | ({ type: 'log_truncated'; runId: string; vertexId: string; dropped: number; ts: number } & { category: 'content' })
  | VertexContentBlockEvent;
