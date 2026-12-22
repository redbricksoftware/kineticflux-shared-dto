/**
 * Which steps belong to the body of a Loop. The same rule as in the runner's
 * `Graph.loopBody`, for everything that has to know it without running a flow.
 *
 * THE BODY: the steps on a path from the Loop's Item output to its Loop End, and
 * the side branches of that path, such as an error handler. They run once per item.
 * A step that also follows the Done output of the loop, or of one around it, comes
 * after that loop and is not in the body.
 */
export interface LoopPair {
  readonly loopId: string;
  readonly endId: string;
}

export interface LoopGraphEdge {
  readonly from: string;
  readonly output: string;
  readonly to: string;
}

export interface LoopBody<E extends LoopGraphEdge = LoopGraphEdge> {
  readonly steps: ReadonlySet<string>;
  /**
   * The edges that bring a value into the body: the item, and the outputs of steps
   * outside the loop, which run before it.
   */
  readonly incoming: readonly E[];
}

/** The body of every loop, by the id of the Loop. */
export function loopBodies<E extends LoopGraphEdge>(
  loops: readonly LoopPair[],
  edges: readonly E[],
): Map<string, LoopBody<E>> {
  const next = group(edges, (e) => e.from, (e) => e.to);
  const previous = group(edges, (e) => e.to, (e) => e.from);
  const parts = loops.map(({ loopId, endId }) => {
    const targets = (item: boolean): string[] => edges.filter((e) => e.from === loopId && (e.output === 'item') === item).map((e) => e.to);
    return { loopId, endId, forward: reach(targets(true), next, endId), after: reach([endId, ...targets(false)], next) };
  });
  return new Map(parts.map(({ loopId, endId, forward, after }) => {
    const toEnd = reach([endId], previous);
    const around = parts.filter((p) => p.loopId !== loopId && p.forward.has(loopId));
    const steps = new Set([...forward].filter((id) => id !== endId && id !== loopId
      && (toEnd.has(id) || !(after.has(id) || around.some((p) => p.after.has(id))))));
    const incoming = edges.filter((e) => steps.has(e.to) && !steps.has(e.from) && (e.from === loopId ? e.output === 'item' : !after.has(e.from)));
    return [loopId, { steps, incoming }];
  }));
}

function group<E>(edges: readonly E[], key: (e: E) => string, value: (e: E) => string): Map<string, string[]> {
  const map = new Map<string, string[]>();
  for (const e of edges) {
    const list = map.get(key(e));
    if (list) list.push(value(e));
    else map.set(key(e), [value(e)]);
  }
  return map;
}

function reach(from: readonly string[], next: ReadonlyMap<string, readonly string[]>, stopAt?: string): Set<string> {
  const seen = new Set(from);
  // The loop also visits the ids it adds.
  for (const id of seen) if (id !== stopAt) for (const other of next.get(id) ?? []) seen.add(other);
  return seen;
}
