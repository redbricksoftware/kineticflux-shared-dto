import { findDeadSteps } from '../../src/flow-graph/deadSteps.js';
import type { ComponentManifestDTO } from '../../src/components/component.dto.js';
import type { FlowGraph } from '../../src/runs/flow.entity.js';

const handle = (name: string, required = false): object => ({ type: 'HANDLE', name, displayName: name, required, accepts: 'json' });
const out = (name: string, extra: object = {}): object => ({ type: 'HANDLE', name, ...extra });
const ERROR = out('__error__', { errorPort: true });
const manifest = (kind: string, inputs: object[], outputs: object[]): ComponentManifestDTO =>
  ({ kind, inputs, outputs }) as unknown as ComponentManifestDTO;
const MANIFESTS: Record<string, ComponentManifestDTO> = {
  trigger: manifest('TRIGGER', [handle('payload', true)], [out('value')]),
  step: manifest('ACTION', [handle('in')], [out('value'), ERROR]),
  logger: manifest('ACTION', [handle('data', true), { type: 'STRING', name: 'message', displayName: 'Message' }], [out('data'), ERROR]),
  two: manifest('ACTION', [handle('x', true), handle('y', true)], [out('value'), ERROR]),
  gated: manifest('ACTION', [
    { type: 'DROPDOWN', name: 'mode', displayName: 'Mode', value: 'a' }, { ...handle('x', true), activeWhen: { mode: 'b' } },
  ], [out('value'), ERROR]),
  if: manifest('ACTION', [handle('data', true)], [out('then', { conditionalOutput: true }), out('else', { conditionalOutput: true }), ERROR]),
  'core.flow_return': manifest('TERMINATOR', [], []),
  'core.loop': manifest('ACTION', [handle('items', true)], [out('item', { conditionalOutput: true }), out('done', { conditionalOutput: true }), ERROR]),
  'core.loop-end': manifest('ACTION', [handle('bodyResult', true)], []),
};

/** `{ a: 'step' }` or `{ a: ['step', data] }`; edges as `a.value -> t.x` or `a ! t.x`. */
function dead(nodes: Record<string, string | [string, object]>, edges: string[]): Record<string, string[]> {
  const graph: FlowGraph = {
    nodes: Object.entries(nodes).map(([id, n]) => {
      const [componentId, data] = typeof n === 'string' ? [n, {}] : n;
      return { id, type: 'component', position: { x: 0, y: 0 }, data: { componentId, ...data } };
    }),
    edges: edges.map((text, i) => {
      const m = /^(\w+)(?:\.(\w+) ->| !) (\w+)\.(\w+)$/.exec(text)!;
      return { id: `e${i}`, source: m[1]!, sourceHandle: m[2] ?? '__error__', target: m[3]!, targetHandle: m[4]!, data: m[2] ? {} : { kind: 'ERROR' } };
    }),
  };
  const warnings = findDeadSteps(graph, (id) => MANIFESTS[id]);
  expect(warnings.every((w) => w.code === 'STEP_NEVER_RUNS')).toBe(true);
  return Object.fromEntries(warnings.map((w) => [w.nodeId, w.inputNames]));
}

describe('findDeadSteps', () => {
  const T = { trg: 'trigger', a: 'step' };
  const start = 'trg.value -> a.in';

  it('is quiet about steps that can run', () => {
    expect(dead({ ...T, log: 'logger', t: 'two', r: 'logger' }, [
      start, 'a.value -> log.data', 'a.value -> t.x', 'trg.value -> t.y', 'a.value -> r.data', 'a ! r.message',
    ])).toEqual({});
  });

  it.each<[string, Record<string, string | [string, object]>, string[], Record<string, string[]>]>([
    ['a Logger with only its message wired to an error', { ...T, log: 'logger' }, [start, 'a ! log.message'], { log: ['data'] }],
    ['two required inputs of which one failure supplies only one', { ...T, t: 'two' }, [start, 'a.value -> t.x', 'a ! t.y'], { t: ['y'] }],
    ['a required input fed only by an error on a step that runs on success', { ...T, log: 'logger' }, [start, 'a.value -> log.message', 'a ! log.data'], { log: ['data'] }],
    ['both sides of an If', { ...T, c: 'if', t: 'two' }, [start, 'a.value -> c.data', 'c.then -> t.x', 'c.else -> t.y'], { t: [] }],
    ['a required field of a Return', { ...T, r: ['core.flow_return', { __fields: [{ name: 'result', type: 'json', required: true }] }] },
      [start, 'a ! r.error'], { r: ['result'] }],
    ['a step after one that never runs', { ...T, c: 'if', t: 'two', u: 'step' },
      [start, 'a.value -> c.data', 'c.then -> t.x', 'c.else -> t.y', 't.value -> u.in'], { t: [], u: [] }],
    ['the steps after one whose required input never arrives', { ...T, t: 'two', u: 'step', alert: 'step' },
      [start, 'a.value -> t.x', 'a ! t.y', 't.value -> u.in', 't ! alert.in'], { t: ['y'], u: [], alert: [] }],
    ['a step that needs two steps whose required inputs never arrive together', { ...T, l: 'logger', m: 'logger', t: 'two' },
      [start, 'a.value -> l.data', 'a ! m.data', 'l.data -> t.x', 'm.data -> t.y'], { t: ['y'] }],
  ])('names %s', (_name, nodes, edges, expected) => {
    expect(dead(nodes, edges)).toEqual(expected);
  });

  it('counts literals and defaults, and ignores inputs that are switched off', () => {
    expect(dead({ ...T, t: ['two', { y: 'literal' }], g: 'gated' }, [start, 'a.value -> t.x', 'a.value -> g.in'])).toEqual({});
    expect(dead({ ...T, g: ['gated', { mode: 'b' }] }, [start, 'a.value -> g.in'])).toEqual({ g: ['x'] });
  });

  describe('loops', () => {
    const LOOP = { trg: 'trigger', L: ['core.loop', { endVertexId: 'E' }] as [string, object], E: ['core.loop-end', { loopId: 'L' }] as [string, object] };
    const items = 'trg.value -> L.items';

    it('is quiet about an ordinary loop and what follows it', () => {
      expect(dead({ ...LOOP, b: 'step', h: 'step', after: 'logger' }, [
        items, 'L.item -> b.item', 'b.value -> E.bodyResult', 'b ! h.in', 'h.value -> E.bodyResult', 'L.done -> after.data',
      ])).toEqual({});
    });

    it('is quiet about a side branch, an item wired to any input, and a value from outside the loop', () => {
      expect(dead({ ...LOOP, p: 'step', b: 'logger', h: 'step', t: 'two' }, [
        items, 'L.item -> b.data', 'b.data -> E.bodyResult', 'b ! h.in', 'trg.value -> p.in', 'p.value -> t.x', 'b.data -> t.y',
      ])).toEqual({});
    });

    it('judges the body of an inner loop by itself', () => {
      expect(dead({ ...LOOP, s: 'step', M: ['core.loop', { endVertexId: 'F' }], F: ['core.loop-end', { loopId: 'M' }], b: 'step', t: 'two' }, [
        items, 'L.item -> s.item', 's.value -> M.items', 'M.item -> b.item', 'b.value -> t.x', 'b ! t.y', 't.value -> F.bodyResult', 'b.value -> F.bodyResult',
        'M.done -> E.bodyResult', 'F.value -> E.bodyResult',
      ])).toEqual({ t: ['y'] });
    });
  });

  it('says nothing about a graph with a cycle; the structural check reports that', () => {
    expect(dead({ a: 'step', b: 'step' }, ['a.value -> b.in', 'b.value -> a.in'])).toEqual({});
  });
});
