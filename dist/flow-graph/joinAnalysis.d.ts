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
/** Steps on a cycle, and edges to unknown steps, are left out. */
export declare function analyzeJoins(steps: readonly JoinStep[], edges: readonly JoinEdge[]): JoinAnalysis;
