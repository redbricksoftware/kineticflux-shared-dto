import { computeVertexConfigHash } from '../../src/runs/computeVertexConfigHash.js';

const baseVertex = {
  componentId: 'http_request',
  manifestVersion: '1.0.0',
  data: { url: 'https://example.com', method: 'GET' },
};
const noEdges: Array<{ fromVertexId: string; fromOutputName: string; toInputName: string }> = [];

describe('computeVertexConfigHash', () => {
  it('returns a 64-char hex SHA-256 digest', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges)).toMatch(/^[0-9a-f]{64}$/);
  });

  it('is deterministic across calls', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .toBe(computeVertexConfigHash(baseVertex, noEdges));
  });

  it('is insensitive to data key ordering', () => {
    const h1 = computeVertexConfigHash({ ...baseVertex, data: { url: 'u', method: 'GET' } }, noEdges);
    const h2 = computeVertexConfigHash({ ...baseVertex, data: { method: 'GET', url: 'u' } }, noEdges);
    expect(h1).toBe(h2);
  });

  it('changes when componentId changes', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .not.toBe(computeVertexConfigHash({ ...baseVertex, componentId: 'http_post' }, noEdges));
  });

  it('changes when manifestVersion changes', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .not.toBe(computeVertexConfigHash({ ...baseVertex, manifestVersion: '1.0.1' }, noEdges));
  });

  it('changes when an input value changes', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .not.toBe(computeVertexConfigHash({ ...baseVertex, data: { ...baseVertex.data, url: 'https://x' } }, noEdges));
  });

  it('changes when incoming edges change', () => {
    const e1 = [{ fromVertexId: 'A', fromOutputName: 'out', toInputName: 'in' }];
    const e2 = [{ fromVertexId: 'B', fromOutputName: 'out', toInputName: 'in' }];
    expect(computeVertexConfigHash(baseVertex, e1))
      .not.toBe(computeVertexConfigHash(baseVertex, e2));
  });

  it('is insensitive to incoming edge ordering', () => {
    const a = [
      { fromVertexId: 'A', fromOutputName: 'out', toInputName: 'in1' },
      { fromVertexId: 'B', fromOutputName: 'out', toInputName: 'in2' },
    ];
    const b = [
      { fromVertexId: 'B', fromOutputName: 'out', toInputName: 'in2' },
      { fromVertexId: 'A', fromOutputName: 'out', toInputName: 'in1' },
    ];
    expect(computeVertexConfigHash(baseVertex, a))
      .toBe(computeVertexConfigHash(baseVertex, b));
  });

  it('ignores UI-only fields (position, selected, width, height, dragging, positionAbsolute)', () => {
    const withUi = {
      ...baseVertex,
      data: { ...baseVertex.data, position: { x: 1, y: 2 }, selected: true, width: 200, height: 100, dragging: false, positionAbsolute: { x: 0, y: 0 } },
    };
    expect(computeVertexConfigHash(withUi, noEdges))
      .toBe(computeVertexConfigHash(baseVertex, noEdges));
  });
});
