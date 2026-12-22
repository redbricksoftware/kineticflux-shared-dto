import { loopBodies } from '../../src/flow-graph/loopBody.js';

/** Edges as 'L.item b'. */
function bodies(loops: Record<string, string>, edges: string[]): Record<string, { steps: string[]; incoming: string[] }> {
  const parsed = edges.map((text) => {
    const m = /^(\w+)\.(\w+) (\w+)$/.exec(text)!;
    return { from: m[1]!, output: m[2]!, to: m[3]! };
  });
  const result = loopBodies(Object.entries(loops).map(([loopId, endId]) => ({ loopId, endId })), parsed);
  return Object.fromEntries([...result].map(([id, b]) => [id, { steps: [...b.steps].sort(), incoming: b.incoming.map((e) => `${e.from}.${e.output} ${e.to}`) }]));
}

describe('loopBodies', () => {
  it('has the steps on the way to Loop End and their side branches, but not what follows Done', () => {
    expect(bodies({ L: 'E' }, ['L.item a', 'a.out E', 'a.out z', 'z.out zz', 'L.done after', 'a.out after', 'after.out last'])).toEqual({
      L: { steps: ['a', 'z', 'zz'], incoming: ['L.item a'] },
    });
  });

  it('names the values that come from outside, except from steps after the loop', () => {
    expect(bodies({ L: 'E' }, ['p.out a', 'L.item a', 'L.item b', 'a.out b', 'b.out E', 'L.done q', 'q.out b']).L!.incoming)
      .toEqual(['p.out a', 'L.item a', 'L.item b']);
  });

  it('gives a side branch to the innermost loop, and what follows an outer loop to none', () => {
    expect(bodies({ L: 'E', M: 'F' }, ['L.item m', 'm.out M', 'M.item b', 'b.out F', 'b.out z', 'M.done c', 'c.out E', 'b.out last', 'L.done last'])).toEqual({
      L: { steps: ['F', 'M', 'b', 'c', 'm', 'z'], incoming: ['L.item m'] },
      M: { steps: ['b', 'z'], incoming: ['M.item b'] },
    });
  });
});
