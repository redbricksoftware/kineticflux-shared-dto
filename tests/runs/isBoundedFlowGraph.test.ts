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
