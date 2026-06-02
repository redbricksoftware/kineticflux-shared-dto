// SSE wire format for per-vertex run events. Stable contract — once flows
// are running in production, changes here ripple to every web client.

import type { ConnectorApiCallWireDTO } from './connectorApiCallWire.dto.js';

export type RunEventCategory = 'terminal' | 'content';

export type ContentBlockErrorReason =
  | 'cancelled'
  | 'parsing-error'
  | 'tool-error'
  | 'unknown';

export type ContentBlock =
  | { type: 'text-delta';   text: string }
  | { type: 'tool-use';     toolCallId: string; toolName: string; toolInput: unknown }
  | { type: 'tool-result';  toolCallId: string; output?: unknown; isError?: boolean; durationMs?: number }
  | { type: 'error';        message: string; reason: ContentBlockErrorReason }
  | { type: 'custom';       rendererHint: string; payload: Record<string, unknown> };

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
  /** Model slug, e.g. 'claude-sonnet-4-6' — pass-through to token-svc `model` field. */
  model: string;
}

export const RUN_EVENT_TYPES = [
  'run-started',
  'vertex-started',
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
}

// WIRE-CONTRACT INCONSISTENCY (2026-05-28 prod-review, shared-dto item I):
// `ts` is an ISO **string** on every terminal-category variant below, but a
// **number** (epoch ms) on the content-category `log` / `log_truncated`
// variants. This is a live SSE contract: svc RunEventsConsumerService emits it
// and web parsers consume it, so the type CANNOT be standardized here in
// isolation without creating a transient producer/consumer mismatch on a
// running stream. The fix (standardize on ISO string across ALL variants) must
// land atomically across this type (shared-dto) + svc emitter (Lane S) + web
// parser (Lane W). Re-homed to Lane S+W coordination — do not change `ts`
// unilaterally here.
export type RunEvent =
  | ({ type: 'run-started';            runId: string; ts: string } & { category: 'terminal' })
  | (({ type: 'vertex-started';         runId: string; vertexId: string; ts: string } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-built';           runId: string; vertexId: string; ts: string;
                                      outputSummary?: VertexOutputSummary;
                                      usage?: LlmUsageWireDTO;
                                      connectorApiCalls?: ConnectorApiCallWireDTO[] } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-failed';          runId: string; vertexId: string; ts: string;
                                      error: RunErrorSummary;
                                      usage?: LlmUsageWireDTO;
                                      connectorApiCalls?: ConnectorApiCallWireDTO[] } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-failed-handled';  runId: string; vertexId: string; ts: string;
                                      error: RunErrorSummary } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-cancelled';       runId: string; vertexId: string; ts: string } & LoopIterationFields) & { category: 'terminal' })
  | (({ type: 'vertex-skipped';         runId: string; vertexId: string; ts: string;
                                      reason: 'upstream-failed' | 'upstream-cancelled' | 'reused-from-prior-run' | 'conditional-branch-not-taken';
                                      reusedFromRunId?: string } & LoopIterationFields) & { category: 'terminal' })
  | ({ type: 'loop-iteration-started';  runId: string; loopVertexId: string;
                                      iterationIndex: number; iterationTotal: number; ts: string } & { category: 'terminal' })
  | ({ type: 'loop-iteration-finished'; runId: string; loopVertexId: string;
                                      iterationIndex: number; iterationTotal: number;
                                      status: 'BUILT' | 'FAILED' | 'CANCELLED'; ts: string } & { category: 'terminal' })
  | ({ type: 'run-finished';           runId: string; ts: string;
                                      status: 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'CANCELLED' } & { category: 'terminal' })
  | ({ type: 'log'; runId: string; vertexId: string; level: 'debug' | 'info' | 'warn' | 'error'; message: string; meta?: Record<string, unknown>; ts: number } & { category: 'content' })
  | ({ type: 'log_truncated'; runId: string; vertexId: string; dropped: number; ts: number } & { category: 'content' })
  | VertexContentBlockEvent;
