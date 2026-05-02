import { NODE_REGISTRY } from '../../src/nodes';
import type { FlowGraph } from '../../src/runs/flow.entity';
import { validateFlowGraphStructure } from '../../src/validators/flowGraphStructure';

const emptyGraph: FlowGraph = { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } };

const validHttpNode = (id = 'n1') => ({
  id,
  type: 'httpRequest',
  position: { x: 0, y: 0 },
  data: { method: 'GET', url: 'https://example.com' },
});

describe('validateFlowGraphStructure', () => {
  it('returns no errors for an empty graph', () => {
    expect(validateFlowGraphStructure(emptyGraph, NODE_REGISTRY)).toEqual([]);
  });

  it('returns no errors for a single valid node', () => {
    const graph: FlowGraph = { ...emptyGraph, nodes: [validHttpNode()] };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toEqual([]);
  });

  it('flags UNKNOWN_NODE_TYPE for unregistered type', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [{ id: 'n1', type: 'mystery', position: { x: 0, y: 0 }, data: {} }],
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toEqual([
      { code: 'UNKNOWN_NODE_TYPE', nodeId: 'n1', typeId: 'mystery' },
    ]);
  });

  it('flags MISSING_REQUIRED_FIELD when a required field is absent', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [{ id: 'n1', type: 'httpRequest', position: { x: 0, y: 0 }, data: { method: 'GET' } }],
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toContainEqual({
      code: 'MISSING_REQUIRED_FIELD',
      nodeId: 'n1',
      fieldName: 'url',
    });
  });

  it('flags UNKNOWN_FIELD on extra keys', () => {
    const node = validHttpNode();
    (node.data as Record<string, unknown>).somethingExtra = 1;
    const graph: FlowGraph = { ...emptyGraph, nodes: [node] };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toContainEqual({
      code: 'UNKNOWN_FIELD',
      nodeId: 'n1',
      fieldName: 'somethingExtra',
    });
  });

  it('flags INVALID_FIELD_VALUE for wrong type', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [{
        id: 'n1',
        type: 'httpRequest',
        position: { x: 0, y: 0 },
        data: { method: 'WRONG', url: 'https://example.com' },
      }],
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toContainEqual({
      code: 'INVALID_FIELD_VALUE',
      nodeId: 'n1',
      fieldName: 'method',
      expected: 'enum:GET|POST|PUT|DELETE',
    });
  });

  it('flags INVALID_FIELD_VALUE when secret field is not a UUID', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [{
        id: 'n1',
        type: 'httpRequest',
        position: { x: 0, y: 0 },
        data: { method: 'GET', url: 'https://example.com', apiKey: 'plaintext-key' },
      }],
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toContainEqual({
      code: 'INVALID_FIELD_VALUE',
      nodeId: 'n1',
      fieldName: 'apiKey',
      expected: 'secret:uuid',
    });
  });

  it('flags DUPLICATE_NODE_ID', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [validHttpNode('n1'), validHttpNode('n1')],
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toContainEqual({
      code: 'DUPLICATE_NODE_ID',
      nodeId: 'n1',
    });
  });

  it('flags EDGE_DANGLING_SOURCE / TARGET', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [validHttpNode('n1')],
      edges: [{ id: 'e1', source: 'ghost', target: 'n1' }, { id: 'e2', source: 'n1', target: 'ghost' }],
    };
    const errors = validateFlowGraphStructure(graph, NODE_REGISTRY);
    expect(errors).toContainEqual({ code: 'EDGE_DANGLING_SOURCE', edgeId: 'e1', nodeId: 'ghost' });
    expect(errors).toContainEqual({ code: 'EDGE_DANGLING_TARGET', edgeId: 'e2', nodeId: 'ghost' });
  });

  it('flags DUPLICATE_EDGE_ID', () => {
    const graph: FlowGraph = {
      ...emptyGraph,
      nodes: [validHttpNode('n1')],
      edges: [{ id: 'e1', source: 'n1', target: 'n1' }, { id: 'e1', source: 'n1', target: 'n1' }],
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toContainEqual({
      code: 'DUPLICATE_EDGE_ID',
      edgeId: 'e1',
    });
  });
});

describe('validateFlowGraphStructure — acyclicity', () => {
  const a = { id: 'a', type: 'httpRequest', position: { x: 0, y: 0 }, data: { method: 'GET', url: 'http://x' } };
  const b = { ...a, id: 'b' };
  const c = { ...a, id: 'c' };

  it('passes a linear DAG', () => {
    const graph = {
      nodes: [a, b, c],
      edges: [{ id: 'e1', source: 'a', target: 'b' }, { id: 'e2', source: 'b', target: 'c' }],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toEqual([]);
  });

  it('passes a diamond DAG', () => {
    const d = { ...a, id: 'd' };
    const graph = {
      nodes: [a, b, c, d],
      edges: [
        { id: 'e1', source: 'a', target: 'b' },
        { id: 'e2', source: 'a', target: 'c' },
        { id: 'e3', source: 'b', target: 'd' },
        { id: 'e4', source: 'c', target: 'd' },
      ],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    expect(validateFlowGraphStructure(graph, NODE_REGISTRY)).toEqual([]);
  });

  it('flags CYCLE_DETECTED on a self-loop', () => {
    const graph = {
      nodes: [a],
      edges: [{ id: 'e1', source: 'a', target: 'a' }],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const errors = validateFlowGraphStructure(graph, NODE_REGISTRY);
    expect(errors).toContainEqual(expect.objectContaining({ code: 'CYCLE_DETECTED' }));
  });

  it('flags CYCLE_DETECTED on a multi-node cycle and includes participating ids', () => {
    const graph = {
      nodes: [a, b, c],
      edges: [
        { id: 'e1', source: 'a', target: 'b' },
        { id: 'e2', source: 'b', target: 'c' },
        { id: 'e3', source: 'c', target: 'a' },
      ],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const errors = validateFlowGraphStructure(graph, NODE_REGISTRY);
    const cycle = errors.find(e => e.code === 'CYCLE_DETECTED');
    expect(cycle).toBeDefined();
    if (cycle && cycle.code === 'CYCLE_DETECTED') {
      expect(cycle.nodeIds.sort()).toEqual(['a', 'b', 'c']);
    }
  });

  it('does not flag a spurious cycle when nodes are duplicated but graph is a DAG', () => {
    const graph = {
      nodes: [a, a, b],   // duplicate id 'a'
      edges: [{ id: 'e1', source: 'a', target: 'b' }],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const errors = validateFlowGraphStructure(graph, NODE_REGISTRY);
    // The duplicate-id error should be present, but no spurious cycle.
    expect(errors).toContainEqual({ code: 'DUPLICATE_NODE_ID', nodeId: 'a' });
    expect(errors.find(e => e.code === 'CYCLE_DETECTED')).toBeUndefined();
  });
});
