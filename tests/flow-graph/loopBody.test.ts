import { loopScopes, type LoopGraphEdge } from '../../src/flow-graph/loopBody.js';

/** Edges as `a.out > b.x`, or `a ! b.x` for the error of a. Loops as `{ L: 'E' }`. */
function plan(loops: Record<string, string>, wires: string[]) {
  const edges = wires.map((text): LoopGraphEdge => {
    const m = /^(\w+)(?:\.(\w+) >| !) (\w+)\.(\w+)$/.exec(text)!;
    return { from: m[1]!, output: m[2] ?? '__error__', to: m[3]!, input: m[4]!, isError: m[2] === undefined };
  });
  const scopes = loopScopes(Object.entries(loops).map(([loopId, endId]) => ({ loopId, endId })), edges);
  return {
    ...scopes,
    /** `{ flow: ['p.x'] }`: the scopes of a step, each with the sources that count there. */
    of: (id: string) => Object.fromEntries(scopes.scopesOf(id).map((s) => [s ?? 'flow', scopes.edgesInto(id, s).map((e) => `${e.from}.${e.input}`)])),
  };
}
const ONE = { L: 'E' };
const body = ['L.item > b.x', 'b.out > E.bodyResult'];
/** L1 and L2 next to each other, with the steps a and b in their bodies. */
const TWO = { L1: 'E1', L2: 'E2' };
const bodies = ['L1.item > a.x', 'a.out > E1.bodyResult', 'L2.item > b.x', 'b.out > E2.bodyResult'];

describe('loopScopes: where a step runs', () => {
  it.each<[string, Record<string, string>, string[], Record<string, string[]>]>([
    ['1. a side branch, once per item', ONE, [...body, 'b.out > s.x'], { L: ['b.x'] }],
    ['1. an error handler of a body step', ONE, [...body, 'b ! s.e'], { L: ['b.e'] }],
    ['2. data from the body and other data from outside', ONE, [...body, 'p.out > s.y', 'b.out > s.x'], { L: ['p.y', 'b.x'] }],
    ['3. one handler for a step before the loop and a body step', ONE, [...body, 'p ! s.e', 'b ! s.e', 'p.out > L.items'], { flow: ['p.e'], L: ['b.e'] }],
    ['3. the same with context from outside', ONE, [...body, 'p ! s.e', 'b ! s.e', 'q.out > s.y'], { flow: ['p.e', 'q.y'], L: ['b.e', 'q.y'] }],
    ['3. one input fed from outside and from the body', ONE, [...body, 'p.out > s.x', 'b.out > s.x'], { flow: ['p.x'], L: ['b.x'] }],
    ['3. not outside when the outside lacks an input', ONE, [...body, 'p ! s.e', 'b.out > s.x'], { L: ['p.e', 'b.x'] }],
    ['4. a logger or handler of two loops', TWO, [...bodies, 'a.out > s.x', 'b ! s.x'], { L1: ['a.x'], L2: ['b.x'] }],
    ['4. a handler of two loops, one after the other', TWO, [...bodies, 'L1.done > L2.items', 'a ! s.e', 'b ! s.e'], { L1: ['a.e'], L2: ['b.e'] }],
    ['4. a step that needs both loops', TWO, [...bodies, 'a.out > s.x', 'b.out > s.y'], { flow: ['a.x', 'b.y'] }],
    ['5. the error of a body step with context from outside', ONE, [...body, 'p.out > s.x', 'b ! s.e'], { L: ['p.x', 'b.e'] }],
    ['6. after Done', ONE, [...body, 'L.done > s.x'], { flow: ['L.x'] }],
    ['6. after Done, with the error of a body step', ONE, [...body, 'L.done > q.x', 'q.out > s.x', 'b ! s.e'], { flow: ['q.x'] }],
    ['6. after Done, with data of a body step', ONE, [...body, 'L.done > s.x', 'b.out > s.y'], { flow: ['L.x', 'b.y'] }],
  ])('%s', (_name, loops, wires, expected) => {
    expect(plan(loops, wires).of('s')).toEqual(expected);
  });

  it('7. keeps the path to Loop End in the loop, without values from behind it', () => {
    const p = plan(ONE, [...body, 'p.out > b.x', 'p ! b.e', 'L.done > q.x', 'q.out > b.y']);
    expect(p.of('b')).toEqual({ L: ['L.x', 'p.x', 'p.e'] });
    expect(p.sourcesOf('L')).toEqual(['p']);
  });

  it('8. runs a Loop in one scope only', () => {
    const p = plan({ L: 'E', M: 'F' }, [...body, 'p ! M.items', 'b ! M.items', 'M.item > c.x', 'c.out > F.bodyResult']);
    expect(p.of('M')).toEqual({ flow: ['p.items'] });
    expect(p.of('c')).toEqual({ M: ['M.x'] });
  });

  const nested = { L: 'E', M: 'F' };
  const inner = ['L.item > l.x', 'l.out > M.items', 'M.item > m.x', 'm.out > F.bodyResult', 'M.done > c.x', 'c.out > E.bodyResult'];

  it('sees every loop around a nested one', () => {
    const p = plan(nested, [...inner, 'm ! s.e', 'l ! s.e', 'p ! s.e', 's.out > t.x', 'p.out > m.y', 'm.out > u.x', 'L.done > z.x', 'u.out > z.x']);
    expect(p.of('m')).toEqual({ M: ['M.x', 'p.y'] });
    expect(p.of('c')).toEqual({ L: ['M.x'] });
    expect(p.of('s')).toEqual({ flow: ['p.e'], L: ['l.e'], M: ['m.e'] });
    expect(p.of('t')).toEqual({ flow: ['s.x'], L: ['s.x'], M: ['s.x'] });
    expect(p.of('z')).toEqual({ flow: ['L.x'] });
    expect([...p.bodyOf('L')].sort()).toEqual(['F', 'M', 'c', 'l', 'm', 's', 't', 'u']);
    expect([...p.bodyOf('M')].sort()).toEqual(['m', 's', 't', 'u']);
    expect(p.sourcesOf('L')).toEqual(['p']);
    expect([undefined, 'L', 'M'].map(p.loopsAround)).toEqual([[], ['L'], ['M', 'L']]);
  });

  it('never makes two loops wait for each other', () => {
    const p = plan(TWO, [...bodies, 'L1.done > q.x', 'q.out > b.y', 'L2.done > r.x', 'r.out > a.y']);
    expect([p.sourcesOf('L1'), p.sourcesOf('L2')].filter((s) => s.length > 0)).toHaveLength(1);
  });

  it('is not behind a loop only because another step makes the loops wait for each other', () => {
    // t makes L1 wait for q, which comes after L2. Its handler h is still one of both scopes.
    const p = plan(TWO, [...bodies, 'L2.done > q.x', 'q.out > t.y', 'a.out > t.x', 'L1.done > r.x', 'r ! h.e', 'b ! h.e']);
    expect(p.sourcesOf('L1')).toEqual(['q']);
    expect(p.of('h')).toEqual({ flow: ['r.e'], L2: ['b.e'] });
  });

  it('leaves the steps on a cycle in the flow, for the check that reports it', () => {
    expect(plan(ONE, [...body, 'c.out > d.x', 'd.out > c.x']).of('c')).toEqual({ flow: ['d.x'] });
  });
});
