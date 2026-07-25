import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateFlowDTO } from '../../src/runs/flow.entity.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(CreateFlowDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('IsBoundedFlowGraph per-node payload + shape', () => {
  it('accepts a small well-formed graph', async () => {
    const data = {
      nodes: [{ id: 'n1', data: { url: 'https://example.com' } }],
      edges: [{ id: 'e1', source: 'n1', target: 'n1' }],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });

  it('accepts empty nodes/edges arrays', async () => {
    const data = { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });

  it('rejects a graph whose single node carries an oversized data blob', async () => {
    // Legal node/edge count, but one node carries a ~512 KB data blob — over the
    // per-node cap. Kept comfortably under the 2 MB whole-graph MaxJsonSize cap so
    // we are exercising the per-node rule, not the whole-graph rule.
    const huge = 'x'.repeat(512 * 1024);
    const data = {
      nodes: [{ id: 'n1', data: { blob: huge } }],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a node missing an id', async () => {
    const data = {
      nodes: [{ data: {} }],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects when nodes is not an array', async () => {
    const data = { nodes: {}, edges: [] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects when edges is not an array', async () => {
    const data = { nodes: [], edges: {} };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('accepts a node with ~200 KB data (just under the per-node cap)', async () => {
    const blob = 'x'.repeat(200 * 1024);
    const data = {
      nodes: [{ id: 'n1', data: { blob } }],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });
});

describe('IsBoundedFlowGraph edge integrity checks (L2)', () => {
  it('accepts a well-formed graph with valid edge endpoints', async () => {
    const data = {
      nodes: [
        { id: 'n1', data: {} },
        { id: 'n2', data: {} },
      ],
      edges: [{ id: 'e1', source: 'n1', target: 'n2' }],
    };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });

  it('rejects a graph with a dangling edge (target not in nodes)', async () => {
    const data = {
      nodes: [{ id: 'n1', data: {} }],
      edges: [{ id: 'e1', source: 'n1', target: 'DOES_NOT_EXIST' }],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a graph with a dangling edge (source not in nodes)', async () => {
    const data = {
      nodes: [{ id: 'n2', data: {} }],
      edges: [{ id: 'e1', source: 'DOES_NOT_EXIST', target: 'n2' }],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects an edge missing source', async () => {
    const data = {
      nodes: [{ id: 'n1', data: {} }, { id: 'n2', data: {} }],
      edges: [{ id: 'e1', target: 'n2' }],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects an edge with an empty id', async () => {
    const data = {
      nodes: [{ id: 'n1', data: {} }, { id: 'n2', data: {} }],
      edges: [{ id: '', source: 'n1', target: 'n2' }],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });
});

// DTO-TEST-017: GRAPH_PAYLOAD_MAX_NODES (500) / GRAPH_PAYLOAD_MAX_EDGES (1000)
// are the actual DoS-bound "IsBoundedFlowGraph" guard is named for, but the
// suite never exercised the count-cap rejection paths, `data` being an array,
// or a node whose data fails JSON.stringify (BigInt/circular).
describe('IsBoundedFlowGraph node/edge count caps (DTO-TEST-017)', () => {
  function makeNodes(count: number): Array<{ id: string }> {
    return Array.from({ length: count }, (_, i) => ({ id: `n${i}` }));
  }

  it('accepts exactly GRAPH_PAYLOAD_MAX_NODES (500) nodes', async () => {
    const data = { nodes: makeNodes(500), edges: [] };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });

  it('rejects GRAPH_PAYLOAD_MAX_NODES + 1 (501) nodes', async () => {
    const data = { nodes: makeNodes(501), edges: [] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('accepts exactly GRAPH_PAYLOAD_MAX_EDGES (1000) edges between two valid nodes', async () => {
    const edges = Array.from({ length: 1000 }, (_, i) => ({ id: `e${i}`, source: 'n1', target: 'n2' }));
    const data = { nodes: [{ id: 'n1' }, { id: 'n2' }], edges };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });

  it('rejects GRAPH_PAYLOAD_MAX_EDGES + 1 (1001) edges', async () => {
    const edges = Array.from({ length: 1001 }, (_, i) => ({ id: `e${i}`, source: 'n1', target: 'n2' }));
    const data = { nodes: [{ id: 'n1' }, { id: 'n2' }], edges };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects data that is itself an array (not an object with nodes/edges)', async () => {
    const v = await violations({ name: 'Flow', data: [] });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a node whose data contains a BigInt (JSON.stringify throws)', async () => {
    const data = {
      nodes: [{ id: 'n1', data: { amount: 1n } }],
      edges: [],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  // NOTE: a circular-reference `data` value (the other JSON.stringify-throws
  // case the validator's try/catch guards against) is not exercised here —
  // class-transformer's plainToInstance recurses into the payload before the
  // validator ever runs and stack-overflows on a genuine cycle, so it cannot
  // be driven through this DTO-level harness. The BigInt case above already
  // exercises the same try/catch branch.
});

describe('IsBoundedFlowGraph — vertex sample caps', () => {
  const sample = (label: string, payloadBytes: number) => ({
    label,
    data: { blob: 'x'.repeat(payloadBytes) },
    source: 'USER_PASTED',
  });

  it('accepts a node carrying 10 in-cap samples', async () => {
    const data = {
      nodes: [{
        id: 'n1',
        data: { __sampleOutputs: Array.from({ length: 10 }, (_, i) => sample(`s${i}`, 1000)) },
      }],
      edges: [],
    };
    expect(await violations({ name: 'Flow', data })).toEqual([]);
  });

  it('rejects more than 10 samples on one node', async () => {
    const data = {
      nodes: [{
        id: 'n1',
        data: { __sampleOutputs: Array.from({ length: 11 }, (_, i) => sample(`s${i}`, 10)) },
      }],
      edges: [],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a single sample over 16 KB', async () => {
    const data = {
      nodes: [{ id: 'n1', data: { __sampleOutputs: [sample('big', 17 * 1024)] } }],
      edges: [],
    };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a non-array __sampleOutputs', async () => {
    const data = { nodes: [{ id: 'n1', data: { __sampleOutputs: { label: 'x' } } }], edges: [] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
  });

  it('rejects a sample missing a label or with an unknown source', async () => {
    const noLabel = { nodes: [{ id: 'n1', data: { __sampleOutputs: [{ data: {}, source: 'USER_PASTED' }] } }], edges: [] };
    expect((await violations({ name: 'Flow', data: noLabel })).length).toBeGreaterThan(0);

    const badSource = { nodes: [{ id: 'n1', data: { __sampleOutputs: [{ label: 'a', data: {}, source: 'NOPE' }] } }], edges: [] };
    expect((await violations({ name: 'Flow', data: badSource })).length).toBeGreaterThan(0);
  });
});
