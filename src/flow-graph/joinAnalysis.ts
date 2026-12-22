/**
 * What the graph alone says about steps with error edges. The runner's engine
 * decides with it which of them run when nothing failed, and the publish check
 * decides with it which steps can never run (`deadSteps.ts`). One implementation,
 * so that the two cannot disagree.
 *
 * THE JOIN RULE. A data edge delivers when its source succeeded (and took that
 * output), an error edge when its source failed. A data edge from a step that only
 * runs after a failure counts as an error edge.
 *
 *  1. No error edges: the step runs when every edge delivers.
 *  2. An error edge delivers: the step runs, unless a data edge does not deliver
 *     and no error edge delivers into the same input.
 *  3. No error edge delivers: the step waits for a failure and does not run,
 *     unless its error edges and all its data edges can never deliver in the same
 *     run. Then it is a SUCCESS JOIN and runs when all its data edges deliver.
 *
 * So `a.value -> t.x` with `a.error -> t.y` is a success join: `a` succeeds or
 * fails. An alert with context from `a` and the error of a later step `b` is not,
 * because `b` can fail after `a` delivered. A step whose data edges can never all
 * deliver is not one either: it runs only after a failure.
 */

export interface JoinStep {
  readonly id: string;
  /** Outputs of which a run takes exactly one (If's `then` and `else`). */
  readonly exclusiveOutputs?: readonly string[];
  /** Outputs that never deliver in this graph (Loop's `item`, outside the loop body). */
  readonly deadOutputs?: readonly string[];
  /**
   * Inputs without which the step cannot complete, fed by edges. `canRunWith` takes
   * it that such a step is skipped when one gets no value. `successJoins` does not
   * depend on them: the engine starts a step by its edges alone.
   */
  readonly needs?: readonly string[];
}

export interface JoinEdge {
  readonly from: string;
  readonly output: string;
  readonly to: string;
  readonly input: string;
  readonly isError: boolean;
}

export interface JoinAnalysis {
  /** The steps with an error edge that also run when nothing failed. */
  readonly successJoins: ReadonlySet<string>;
  /**
   * Is there a combination of outcomes in which the step runs and each of `inputs`
   * gets a value from an edge? `true` when the search gave up.
   */
  canRunWith(stepId: string, inputs: readonly string[]): boolean;
}

/*
 * METHOD. "Can these edges deliver in one run?" is a search over what the steps
 * before them must do. Each step becomes a node of an AND/OR graph: a node has
 * OPTIONS, and an option is a list of DEMANDS on earlier nodes ("a succeeded",
 * "b failed", "c took `then`"). `Search` walks the demands from the last node to
 * the first, so two demands on the same step meet before that step is expanded,
 * and a contradiction shows at once. What is left to do at a node depends only on
 * the demands still open, so results are remembered and shared by all questions
 * about the graph. The walk stops as soon as plain success of all remaining steps
 * is enough, which keeps ordinary graphs close to linear.
 *
 * The question is NP-hard in general, so a search has a budget. When it runs out
 * the step waits for a failure: that never runs an alert on success.
 */
const SEARCH_BUDGET = 2_000;
/** A node with one option is only worth remembering while few demands are open. */
const NARROW = 8;

const NONE = 0;
const SUCCEEDED = 1;
const FAILED = 2;
/** `FIRST_OUTPUT + k`: succeeded and took its k-th exclusive output. */
const FIRST_OUTPUT = 3;

interface Demand {
  readonly node: number;
  readonly outcome: number;
}
type Option = readonly Demand[];

/** Both outcomes at once, or NONE when they contradict each other. */
function combine(a: number, b: number): number {
  if (a === b || b === NONE) return a;
  if (a === NONE) return b;
  if (a === FAILED || b === FAILED) return NONE;
  if (a === SUCCEEDED) return b;
  return b === SUCCEEDED ? a : NONE;
}

class Search {
  private readonly options: Option[][] = [];
  /** Nodes that are met when every step succeeds, whichever outputs are taken. */
  private readonly easy: boolean[] = [];
  private readonly known = new Map<string, boolean>();
  /** The demanded outcome per node, and the nodes that have one, in order. */
  private readonly open: number[] = [];
  private readonly openNodes: number[] = [];
  private hardCount = 0;

  /** Demands may only name nodes added before. */
  add(options: Option[]): number {
    this.options.push(options);
    this.easy.push(options.some((option) => option.every((d) => this.isEasy(d.node, d.outcome))));
    this.open.push(NONE);
    return this.options.length - 1;
  }

  /** Can all demands be met in one run? `undefined` when the search gave up. */
  canMeet(demands: Option): boolean | undefined {
    const trail: Demand[] = [];
    const choices: { node: number; next: number; trail: number; key: string }[] = [];
    let steps = 0;
    let consistent = this.demandAll(demands, trail);
    let result: boolean | undefined;

    while (result === undefined) {
      if (consistent) {
        if (this.hardCount === 0) {
          result = true;
          break;
        }
        const node = this.openNodes.at(-1)!;
        const options = this.options[node]!;
        const remember = options.length !== 1 || this.openNodes.length <= NARROW;
        if (!remember) {
          this.set(node, NONE, trail);
          consistent = this.demandAll(options[0]!, trail);
          continue;
        }
        const key = this.stateKey();
        const known = this.known.get(key);
        if (known === true) {
          result = true;
          break;
        }
        if (known === undefined) {
          if (options.length > 1 && ++steps > SEARCH_BUDGET) break;
          choices.push({ node, next: 0, trail: trail.length, key });
        }
      }
      // Take the next option of the latest choice that has one left.
      for (;;) {
        const choice = choices.at(-1);
        if (!choice) {
          result = false;
          break;
        }
        this.undo(trail, choice.trail);
        const option = this.options[choice.node]![choice.next++];
        if (option) {
          this.set(choice.node, NONE, trail);
          consistent = this.demandAll(option, trail);
          break;
        }
        this.known.set(choice.key, false);
        choices.pop();
      }
    }

    if (result === true) for (const choice of choices) this.known.set(choice.key, true);
    this.undo(trail, 0);
    return result;
  }

  private isEasy(node: number, outcome: number): boolean {
    return outcome === SUCCEEDED && this.easy[node]!;
  }

  private demandAll(demands: Option, trail: Demand[]): boolean {
    for (const { node, outcome } of demands) {
      const combined = combine(this.open[node]!, outcome);
      if (combined === NONE) return false;
      this.set(node, combined, trail);
    }
    return true;
  }

  private set(node: number, outcome: number, trail: Demand[] | undefined): void {
    const before = this.open[node]!;
    if (before === outcome) return;
    trail?.push({ node, outcome: before });
    if (before !== NONE && !this.isEasy(node, before)) this.hardCount--;
    if (outcome !== NONE && !this.isEasy(node, outcome)) this.hardCount++;
    this.open[node] = outcome;
    if (before !== NONE && outcome !== NONE) return;
    let at = this.openNodes.length;
    while (at > 0 && this.openNodes[at - 1]! >= node) at--;
    if (outcome === NONE) this.openNodes.splice(at, 1);
    else this.openNodes.splice(at, 0, node);
  }

  private undo(trail: Demand[], length: number): void {
    while (trail.length > length) {
      const { node, outcome } = trail.pop()!;
      this.set(node, outcome, undefined);
    }
  }

  private stateKey(): string {
    return this.openNodes.map((node) => `${node}:${this.open[node]}`).join();
  }
}

/** Steps on a cycle, and edges to unknown steps, are left out. */
export function analyzeJoins(steps: readonly JoinStep[], edges: readonly JoinEdge[]): JoinAnalysis {
  const search = new Search();
  const successJoins = new Set<string>();
  const byId = new Map(steps.map((s) => [s.id, s]));
  const incoming = new Map<string, JoinEdge[]>(steps.map((s) => [s.id, []]));
  for (const e of edges) if (byId.has(e.from)) incoming.get(e.to)?.push(e);

  const errorOnly = new Set<string>();
  const order = topologicalOrder(steps, edges, incoming);

  /** What it takes for `edge` to deliver: one option, or none when it never does. */
  const deliver = (edge: JoinEdge, nodeOf: ReadonlyMap<string, number>): Option[] => {
    const node = nodeOf.get(edge.from)!;
    if (edge.isError) return [[{ node, outcome: FAILED }]];
    const { exclusiveOutputs = [], deadOutputs = [] } = byId.get(edge.from)!;
    if (deadOutputs.includes(edge.output)) return [];
    const output = exclusiveOutputs.indexOf(edge.output);
    return [[{ node, outcome: output < 0 ? SUCCEEDED : FIRST_OUTPUT + output }]];
  };
  /** All edges deliver, as the demands of one option; `undefined` when one never can. */
  const all = (list: readonly JoinEdge[], nodeOf: ReadonlyMap<string, number>): Option | undefined => {
    const options = list.map((e) => deliver(e, nodeOf));
    return options.every((o) => o.length > 0) ? options.flatMap((o) => o[0]!) : undefined;
  };
  const met = (options: Option[]): Demand => ({ node: search.add(options), outcome: SUCCEEDED });
  const supplied = (id: string, input: string, nodeOf: ReadonlyMap<string, number>): Demand =>
    met(incoming.get(id)!.filter((e) => e.input === input).flatMap((e) => deliver(e, nodeOf)));

  /** The ways in which a step can start. `decide` sorts it into `successJoins` or `errorOnly` first. */
  const waysToStart = (id: string, nodeOf: ReadonlyMap<string, number>, decide: boolean): Option[] => {
    const into = incoming.get(id)!;
    const errors = into.filter((e) => e.isError || errorOnly.has(e.from));
    const data = into.filter((e) => !errors.includes(e));
    const allData = all(data, nodeOf);
    if (errors.length === 0) return allData ? [allData] : [];

    const anyError = met(errors.flatMap((e) => deliver(e, nodeOf)));
    if (decide) {
      const runsOnSuccess = data.length > 0 && allData !== undefined
        && search.canMeet(allData) === true
        && search.canMeet([...allData, anyError]) === false;
      (runsOnSuccess ? successJoins : errorOnly).add(id);
    }
    const onSuccess = successJoins.has(id) && allData ? [allData] : [];

    // An error edge that stands in for no data edge adds no other way to start.
    const standsIn = data.some((d) => errors.some((e) => e.input === d.input));
    if (successJoins.has(id) && !standsIn) return onSuccess;

    // Rule 2: per input, its data edges deliver or an error edge stands in.
    const inputs = [...new Set(data.map((e) => e.input))].map((input) => {
      const own = all(data.filter((e) => e.input === input), nodeOf);
      return met([...(own ? [own] : []), ...errors.filter((e) => e.input === input).flatMap((e) => deliver(e, nodeOf))]);
    });
    return [...onSuccess, [anyError, ...inputs]];
  };

  const starts = new Map<string, number>();
  for (const { id } of order) starts.set(id, search.add(waysToStart(id, starts, true)));

  // The same once more for `canRunWith`, now that a step also needs its inputs.
  let startsWithNeeds = starts;
  let completes = starts;
  if (steps.some((s) => s.needs?.length)) {
    startsWithNeeds = new Map();
    completes = new Map();
    for (const { id, needs = [] } of order) {
      const start = search.add(waysToStart(id, completes, false));
      startsWithNeeds.set(id, start);
      completes.set(id, needs.length === 0 ? start : search.add([
        [{ node: start, outcome: SUCCEEDED }, ...needs.map((input) => supplied(id, input, completes))],
      ]));
    }
  }

  return {
    successJoins,
    canRunWith(stepId, inputs) {
      const node = startsWithNeeds.get(stepId);
      if (node === undefined) return true;
      return search.canMeet([{ node, outcome: SUCCEEDED }, ...inputs.map((input) => supplied(stepId, input, completes))]) !== false;
    },
  };
}

function topologicalOrder(steps: readonly JoinStep[], edges: readonly JoinEdge[], incoming: ReadonlyMap<string, readonly JoinEdge[]>): JoinStep[] {
  const waiting = new Map(steps.map((s) => [s.id, incoming.get(s.id)!.length]));
  const outgoing = new Map<string, JoinEdge[]>(steps.map((s) => [s.id, []]));
  for (const e of edges) if (waiting.has(e.to)) outgoing.get(e.from)?.push(e);
  const byId = new Map(steps.map((s) => [s.id, s]));
  const order = steps.filter((s) => waiting.get(s.id) === 0);
  // The loop also visits the steps it appends.
  for (const step of order) {
    for (const e of outgoing.get(step.id)!) {
      const left = waiting.get(e.to)! - 1;
      waiting.set(e.to, left);
      if (left === 0) order.push(byId.get(e.to)!);
    }
  }
  return order;
}
