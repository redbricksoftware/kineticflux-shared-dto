import type { RunEvent, VertexContentBlockEvent, LlmUsageWireDTO } from '../../src/runs/runEvent.dto.js';
import { RUN_EVENT_TYPES } from '../../src/runs/runEvent.dto.js';
import type { ConnectorApiCallWireDTO } from '../../src/runs/connectorApiCallWire.dto.js';

describe('VertexContentBlockEvent', () => {
  it('round-trips a text-delta block with category=content', () => {
    const ev: VertexContentBlockEvent = {
      type: 'vertex-content-block',
      category: 'content',
      runId: '11111111-1111-1111-1111-111111111111',
      vertexId: 'agent-1',
      ts: '2026-05-23T21:14:32.001Z',
      block: { type: 'text-delta', text: 'Hello' },
    };
    expect(ev.category).toBe('content');
    expect(ev.block.type).toBe('text-delta');
  });

  it('accepts optional sessionId and agentDepth forward-compat fields', () => {
    const ev: VertexContentBlockEvent = {
      type: 'vertex-content-block', category: 'content',
      runId: 'r', vertexId: 'v', ts: 't',
      block: { type: 'tool-use', toolCallId: 'c1', toolName: 'weather', toolInput: {} },
      sessionId: 'sess-1', agentDepth: 2,
    };
    expect(ev.sessionId).toBe('sess-1');
    expect(ev.agentDepth).toBe(2);
  });

});

describe('LlmUsageWireDTO', () => {
  it('carries the actual-served tier identity for a KF_TIER record', () => {
    const usage: LlmUsageWireDTO = {
      inputTokens: 10,
      outputTokens: 5,
      provider: 'openai',
      model: 'gpt5',
      providerSource: 'KF_TIER',
      tierKey: 'FOCUS',
      tierVersion: '1.0',
    };
    expect(usage).toMatchObject({ providerSource: 'KF_TIER', tierKey: 'FOCUS', tierVersion: '1.0' });
  });

  it('omits the tier identity fields for a BYO record', () => {
    const usage: LlmUsageWireDTO = {
      inputTokens: 1,
      outputTokens: 1,
      provider: 'anthropic',
      model: 'claude',
    };
    expect(usage.providerSource).toBeUndefined();
    expect(usage.tierKey).toBeUndefined();
    expect(usage.tierVersion).toBeUndefined();
  });
});

describe('connectorApiCalls parity across per-vertex terminal events', () => {
  // The runner's apiTracker accumulates connector calls regardless of how the
  // vertex terminated. Every per-vertex terminal outcome that can follow a
  // component actually executing must be able to carry them, or the calls are
  // silently dropped and connector accounting under-counts.
  const call: ConnectorApiCallWireDTO = {
    connectorSlug: 'slack',
    method: 'POST',
    endpoint: '/chat.postMessage',
    statusCode: 200,
    occurredAt: '2026-07-26T00:00:00.000Z',
    vertexId: 'v1',
    callSeq: 0,
  };
  const error = {
    errorType: 'HttpError', code: '500', message: 'boom',
    retryable: false, userMessage: null,
  };

  it('vertex-built carries connectorApiCalls', () => {
    const ev: RunEvent = {
      type: 'vertex-built', category: 'terminal',
      runId: 'r', vertexId: 'v1', ts: 't', connectorApiCalls: [call],
    };
    expect(ev).toMatchObject({ connectorApiCalls: [call] });
  });

  it('vertex-failed carries connectorApiCalls', () => {
    const ev: RunEvent = {
      type: 'vertex-failed', category: 'terminal',
      runId: 'r', vertexId: 'v1', ts: 't', error, connectorApiCalls: [call],
    };
    expect(ev).toMatchObject({ connectorApiCalls: [call] });
  });

  it('vertex-failed-handled carries connectorApiCalls (continue-on-error still made the calls)', () => {
    const ev: RunEvent = {
      type: 'vertex-failed-handled', category: 'terminal',
      runId: 'r', vertexId: 'v1', ts: 't', error, connectorApiCalls: [call],
    };
    expect(ev).toMatchObject({ connectorApiCalls: [call] });
  });
});

describe('RUN_EVENT_TYPES', () => {
  // Drift guard: every RunEvent member's type literal must appear in
  // RUN_EVENT_TYPES. Enumerate ALL union member type literals explicitly so
  // the test fails at compile time if a new member is added without updating
  // this list, and fails at runtime if the literal is missing from the array.
  const allRunEventTypeLiterals: RunEvent['type'][] = [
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
  ];

  it('includes vertex-content-block', () => {
    expect(RUN_EVENT_TYPES).toContain('vertex-content-block');
  });

  it('contains every RunEvent union member type literal (drift guard)', () => {
    for (const literal of allRunEventTypeLiterals) {
      expect(RUN_EVENT_TYPES).toContain(literal);
    }
  });
});
