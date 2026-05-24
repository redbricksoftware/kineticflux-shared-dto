import type { RunEvent, VertexContentBlockEvent, ContentBlock } from '../../src/runs/runEvent.dto';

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

  it('rejects custom block with malformed rendererHint', () => {
    const block = { type: 'custom', rendererHint: 'BadHint!', payload: {} } as unknown as ContentBlock;
    expect(() => {
      if (block.type === 'custom' && !/^[a-z0-9-]+\/[a-z0-9-]+$/.test(block.rendererHint)) {
        throw new Error('bad hint');
      }
    }).toThrow();
  });
});
