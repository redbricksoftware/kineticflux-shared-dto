import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateFlowDTO, GRAPH_PAYLOAD_MAX_JSON_BYTES } from '../../src/runs/flow.entity.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(CreateFlowDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

// F1 (roulette flow.entity): a PRESENT `data` graph must carry BOTH `nodes` and
// `edges` as arrays. Before this, `{}` (or a graph missing one array) passed
// validation, then svc's enforceSizeLimits dereferenced `data.nodes.length` and
// TypeError'd into an HTTP 500. Rejecting at the DTO boundary makes it a clean 422.
describe('IsBoundedFlowGraph — nodes/edges required (F1)', () => {
  it('rejects an empty object `{}` (both nodes and edges missing)', async () => {
    const v = await violations({ name: 'Flow', data: {} });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a graph with nodes but no edges key', async () => {
    const data = { nodes: [{ id: 'n1' }] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a graph with edges but no nodes key', async () => {
    const data = { edges: [{ id: 'e1', source: 'n1', target: 'n1' }] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a graph whose nodes is a non-array and edges is present', async () => {
    const v = await violations({ name: 'Flow', data: { nodes: 'oops', edges: [] } });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('rejects a graph whose edges is a non-array and nodes is present', async () => {
    const v = await violations({ name: 'Flow', data: { nodes: [], edges: 'oops' } });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('accepts a minimal valid graph `{ nodes: [], edges: [] }`', async () => {
    expect(await violations({ name: 'Flow', data: { nodes: [], edges: [] } })).toEqual([]);
  });

  it('still treats `data` itself as OPTIONAL (omitting it entirely is fine)', async () => {
    // The graph is optional (defaults to an empty graph); the requirement is only
    // that a PRESENT graph carry both arrays.
    expect(await violations({ name: 'Flow' })).toEqual([]);
  });
});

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
    // per-node cap. Kept comfortably under the 1 MB whole-graph MaxJsonSize cap so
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

// flowentity-1-1 (roulette flow.entity, MED crash-to-500): a node whose `data` is
// a non-plain-object (null / array / primitive) must NOT crash the validator. The
// old guard `if (data !== undefined)` admitted `null`, then indexed
// `null[VERTEX_SAMPLE_OUTPUTS_KEY]` → TypeError; class-validator calls validate()
// with NO try/catch, so the throw escaped and svc's ValidationPipe returned a 500
// instead of a clean 422. These lock in "not-crash": the sample-outputs arm is now
// gated on a plain-object `data`, so null/array/primitive `data` validates cleanly
// for BOUNDING purposes (it passes the id + per-node byte-size checks and simply
// carries no `__sampleOutputs`). A bounding validator is not a full FlowNode schema
// validator, so returning valid here is correct.
describe('IsBoundedFlowGraph — non-plain-object node data does not crash (flowentity-1-1)', () => {
  it('does NOT throw and validates cleanly for a node whose data is null', async () => {
    // Reverting the plain-object guard makes this REJECT with an uncaught
    // TypeError (`Cannot read properties of null`) — the mutation signal.
    await expect(
      violations({ name: 'Flow', data: { nodes: [{ id: 'n1', data: null }], edges: [] } }),
    ).resolves.toEqual([]);
  });

  it('does NOT throw and validates cleanly for a node whose data is an array', async () => {
    await expect(
      violations({ name: 'Flow', data: { nodes: [{ id: 'n1', data: [] }], edges: [] } }),
    ).resolves.toEqual([]);
  });

  it('does NOT throw and validates cleanly for a node whose data is a primitive', async () => {
    await expect(
      violations({ name: 'Flow', data: { nodes: [{ id: 'n1', data: 5 }], edges: [] } }),
    ).resolves.toEqual([]);
  });

  it('still enforces the per-node byte-size cap when data is a (huge) string primitive', async () => {
    // The byte-size cap must apply to EVERY defined `data`, not just objects —
    // the plain-object guard gates only the __sampleOutputs arm, not this check.
    const data = { nodes: [{ id: 'n1', data: 'x'.repeat(512 * 1024) }], edges: [] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('STILL rejects an oversized __sampleOutputs on an OBJECT data (cap not weakened)', async () => {
    // Guards against the guard accidentally skipping the sample arm for objects.
    const bigSample = { label: 'big', data: { blob: 'x'.repeat(17 * 1024) }, source: 'USER_PASTED' };
    const data = { nodes: [{ id: 'n1', data: { __sampleOutputs: [bigSample] } }], edges: [] };
    const v = await violations({ name: 'Flow', data });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });
});

// F3 (roulette flow.entity): the whole-graph MaxJsonSize cap must be HONEST — it
// is aligned to svc's GLOBAL_JSON_BODY_LIMIT ('1mb'), the actual gate for flow
// routes (a >1 MB body 413s at the express parser before validation). The prior
// 2 MB value could never be honored and would silently widen the effective ceiling
// if the body limit were raised. These lock the cap at 1 MB.
describe('IsBoundedFlowGraph — whole-graph MaxJsonSize cap (F3)', () => {
  it('is aligned to the 1 MB global body limit', () => {
    expect(GRAPH_PAYLOAD_MAX_JSON_BYTES).toBe(1 * 1024 * 1024);
  });

  // Each node blob stays under the 256 KB per-node cap; the total serialized graph
  // (~1.25 MB) crosses the whole-graph MaxJsonSize cap, isolating the whole-graph rule.
  const perNodeBlob = 'x'.repeat(250 * 1024);

  it('rejects a graph whose serialized JSON exceeds 1 MB', async () => {
    const nodes = Array.from({ length: 5 }, (_, i) => ({ id: `n${i}`, data: { blob: perNodeBlob } }));
    const v = await violations({ name: 'Flow', data: { nodes, edges: [] } });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('data');
  });

  it('accepts a graph whose serialized JSON stays under 1 MB', async () => {
    const nodes = Array.from({ length: 3 }, (_, i) => ({ id: `n${i}`, data: { blob: perNodeBlob } }));
    expect(await violations({ name: 'Flow', data: { nodes, edges: [] } })).toEqual([]);
  });
});
