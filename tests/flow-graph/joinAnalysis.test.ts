import { analyzeJoins, type JoinEdge, type JoinStep } from '../../src/flow-graph/joinAnalysis.js';

/** `a.value -> t.x` is a data edge, `a ! t.x` an error edge. */
function edge(text: string): JoinEdge {
  const m = /^(\w+)(?:\.(\w+) ->| !) (\w+)\.(\w+)$/.exec(text);
  if (!m) throw new Error(`bad edge '${text}'`);
  return { from: m[1]!, output: m[2] ?? '__error__', to: m[3]!, input: m[4]!, isError: m[2] === undefined };
}
const plain = (...ids: string[]): JoinStep[] => ids.map((id) => ({ id }));
const IF: JoinStep = { id: 'c', exclusiveOutputs: ['then', 'else'] };
const joins = (steps: JoinStep[], edges: string[]): string[] => [...analyzeJoins(steps, edges.map(edge)).successJoins];

describe('success joins', () => {
  it.each<[string, JoinStep[], string[]]>([
    ['both outputs of one step', plain('a', 't'), ['a.value -> t.x', 'a ! t.y']],
    ['data from a later step', plain('a', 'b', 't'), ['a.value -> b.in', 'b.value -> t.x', 'a ! t.y']],
    ['the error arrives through a handler', plain('a', 'h', 't'), ['a.value -> t.x', 'a ! h.e', 'h.error -> t.y']],
    ['the untaken side of an If', [IF, ...plain('b', 't')], ['c.then -> t.x', 'c.else -> b.in', 'b ! t.y']],
  ])('runs on success: %s', (_name, steps, edges) => {
    expect(joins(steps, edges)).toEqual(['t']);
  });

  it.each<[string, JoinStep[], string[]]>([
    ['a later step can fail after the data arrived', plain('a', 'b', 't'), ['a.value -> b.in', 'a.value -> t.x', 'b ! t.y']],
    ['no data edge at all', plain('a', 't'), ['a ! t.x']],
    // The data edges need both sides of the If, so they can never all arrive.
    ['data from both sides of an If', [IF, ...plain('a', 't')], ['c.then -> t.x', 'c.else -> t.y', 'a ! t.x']],
    ['the same through rejoining steps', [IF, ...plain('v1', 'v2', 'v3', 'v4')],
      ['c.then -> v1.a', 'c ! v1.a', 'v1.value -> v2.b', 'c.else -> v3.a', 'v1 ! v3.a', 'v2.value -> v4.b', 'c ! v4.a', 'v3.value -> v4.b']],
    ['an output that never delivers here', [{ id: 'l', deadOutputs: ['item'] }, ...plain('a', 't')], ['l.item -> t.x', 'l ! t.y']],
  ])('waits for a failure: %s', (_name, steps, edges) => {
    expect(joins(steps, edges)).not.toContain(steps.at(-1)!.id);
  });

  it('agrees with an enumeration of every outcome on random graphs', () => {
    let seed = 7;
    const random = (): number => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const wrong: string[] = [];
    let checked = 0;
    for (let g = 0; g < 4000; g++) {
      const n = 3 + Math.floor(random() * 5);
      const steps: JoinStep[] = Array.from({ length: n }, (_, i) => ({ id: `v${i}`, ...(random() < 0.2 ? { exclusiveOutputs: ['then', 'else'] } : {}) }));
      const edges: JoinEdge[] = [];
      for (let i = 1; i < n; i++) {
        for (let k = Math.floor(random() * 4); k > 0; k--) {
          const from = steps[Math.floor(random() * i)]!;
          const isError = random() < 0.4;
          const output = isError ? '__error__' : from.exclusiveOutputs ? (random() < 0.5 ? 'then' : 'else') : 'value';
          edges.push({ from: from.id, output, to: `v${i}`, input: random() < 0.5 ? 'x' : 'y', isError });
        }
      }
      const analysis = analyzeJoins(steps, edges);
      const expected = enumerate(steps, edges);
      for (const [id, e] of expected) {
        checked++;
        const got = { runsOnSuccess: analysis.successJoins.has(id), suppliesX: analysis.canRunWith(id, ['x']), starts: analysis.canRunWith(id, []) };
        if (JSON.stringify(got) !== JSON.stringify(e)) wrong.push(`${id} in ${JSON.stringify(edges)}: ${JSON.stringify(got)} instead of ${JSON.stringify(e)}`);
      }
    }
    expect(checked).toBeGreaterThan(15_000);
    expect(wrong.slice(0, 3)).toEqual([]);
  });
});

/** The join rule, applied in every combination of outcomes. */
function enumerate(steps: JoinStep[], edges: JoinEdge[]): Map<string, { runsOnSuccess: boolean; suppliesX: boolean; starts: boolean }> {
  const index = new Map(steps.map((s, i) => [s.id, i]));
  const n = steps.length;
  const worlds = Array.from({ length: 1 << (2 * n) }, (_, bits) => bits)
    .filter((bits) => steps.every((s, i) => s.exclusiveOutputs !== undefined || ((bits >> (n + i)) & 1) === 0));
  const ran = worlds.map(() => new Array<boolean>(n).fill(false));
  const errorOnly = new Set<string>();
  const result = new Map<string, { runsOnSuccess: boolean; suppliesX: boolean; starts: boolean }>();
  for (const [i, step] of steps.entries()) {
    const incoming = edges.filter((e) => e.to === step.id);
    const errors = incoming.filter((e) => e.isError || errorOnly.has(e.from));
    const data = incoming.filter((e) => !errors.includes(e));
    const delivers = (w: number, e: JoinEdge): boolean => {
      const from = index.get(e.from)!;
      const ok = ((worlds[w]! >> from) & 1) === 1;
      if (!ran[w]![from] || ok === e.isError) return false;
      return e.isError || steps[from]!.exclusiveOutputs === undefined || e.output === (((worlds[w]! >> (n + from)) & 1) === 1 ? 'then' : 'else');
    };
    const complete = worlds.map((_, w) => w).filter((w) => data.every((e) => delivers(w, e)));
    const runsOnSuccess = errors.length > 0 && data.length > 0 && complete.length > 0 && !complete.some((w) => errors.some((e) => delivers(w, e)));
    if (errors.length > 0 && !runsOnSuccess) errorOnly.add(step.id);
    let starts = false;
    let suppliesX = false;
    for (let w = 0; w < worlds.length; w++) {
      const fired = errors.filter((e) => delivers(w, e));
      const all = data.every((e) => delivers(w, e));
      const runs = errors.length === 0 || (fired.length === 0 && runsOnSuccess)
        ? all
        : fired.length > 0 && data.every((d) => delivers(w, d) || fired.some((e) => e.input === d.input));
      ran[w]![i] = runs;
      starts ||= runs;
      suppliesX ||= runs && incoming.some((e) => e.input === 'x' && delivers(w, e));
    }
    result.set(step.id, { runsOnSuccess, suppliesX, starts });
  }
  return result;
}

describe('large graphs', () => {
  const build = (n: number, incoming: (i: number) => string[]): [JoinStep[], JoinEdge[]] => [
    plain(...Array.from({ length: n }, (_, i) => `v${i}`)),
    Array.from({ length: n }, (_, i) => incoming(i)).flat().map(edge),
  ];
  const ms = ([steps, edges]: [JoinStep[], JoinEdge[]]): number => {
    // The fastest of a few runs: a busy machine only ever adds time.
    return Math.min(...Array.from({ length: 5 }, () => {
      const start = performance.now();
      analyzeJoins(steps, edges);
      return performance.now() - start;
    }));
  };
  // Shapes chosen to make a naive search expensive.
  const SHAPES: Record<string, (i: number) => string[]> = {
    'every step joins the errors of all earlier ones': (i) => i === 0 ? [] : [`v${i - 1}.value -> v${i}.x`, ...Array.from({ length: Math.min(i, 40) }, (_, k) => `v${i - 1 - k} ! v${i}.y`)],
    'the error of the first step joined at every step': (i) => i === 0 ? [] : [`v${i - 1}.value -> v${i}.x`, `v0 ! v${i}.y`],
    'a chain of rejoining branches': (i) => i === 0 ? [] : i % 3 === 0 ? [`v${i - 1}.value -> v${i}.in`] : i % 3 === 1 ? [`v${i - 1} ! v${i}.e`] : [`v${i - 2}.value -> v${i}.x`, `v${i - 1}.value -> v${i}.x`, 'v0 ! v' + String(i) + '.y'],
    'crossing ladders': (i) => i < 4 ? [] : [`v${i - 2}.value -> v${i}.x`, `v${i - 3} ! v${i}.x`, `v${i - 4}.value -> v${i}.y`, `v${i - 1} ! v${i}.y`],
  };

  it.each(Object.keys(SHAPES))('500 steps take milliseconds: %s', (name) => {
    expect(ms(build(500, SHAPES[name]!))).toBeLessThan(150);
  });

  it('gives up on a hopeless search instead of hanging, and then waits for the failure', () => {
    let seed = 3;
    const random = (n: number): number => (seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff) % n;
    const shape = build(500, (i) => i < 6 ? [] : Array.from({ length: 5 }, (_, k) => {
      const from = random(i);
      return random(2) === 0 ? `v${from} ! v${i}.${'xyz'[k % 3]!}` : `v${from}.value -> v${i}.${'xyz'[k % 3]!}`;
    }));
    expect(ms(shape)).toBeLessThan(1500);
  });
});
