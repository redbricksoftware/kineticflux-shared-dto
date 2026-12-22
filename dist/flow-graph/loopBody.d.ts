/**
 * Where a step runs: once in the flow itself, once per item of a loop, or both. The
 * engine, the publish check and the canvas use this one implementation.
 *
 * THE RULE. The flow is a scope, and the body of every loop is a scope inside the one
 * that holds its Loop. A step runs in every scope that can start it by itself: an edge
 * comes from a step that runs there, or from the Loop's item, and what the step also
 * needs is there or in a scope around it. In detail:
 *
 *  1. Fed from a loop body only, such as an error handler or a side branch: once per item.
 *  2. Data from a body and other data from outside: once per item, with the outside value.
 *     The outside step runs before the loop.
 *  3. An error handler of a step outside and of a body step: once when the outside step
 *     fails, and once for every item whose body step fails. The same for two data edges
 *     into ONE input: either value is enough. A step does not start again in the body for
 *     an edge that has started it outside.
 *  4. Fed by the bodies of two loops: once per item of each, unless it needs data of both,
 *     which no scope has.
 *  5. The error of a body step with data from outside waits for that error: per item with a
 *     failure, and not outside, where nothing has failed.
 *  6. After the loop, by an edge from Done or a step behind it: once, after the loop, and
 *     not in its body.
 *  7. On a path from Item to Loop End: only in that loop, never around it. A value from
 *     behind the loop does not reach it.
 *  8. A Loop itself runs in one scope, the outermost that can start it.
 *
 * A step that no scope can start stays in the innermost scope around all its sources.
 * The join rule (joinAnalysis.ts) then skips it.
 */
export interface LoopPair {
    readonly loopId: string;
    readonly endId: string;
}
export interface LoopGraphEdge {
    readonly from: string;
    readonly output: string;
    readonly to: string;
    readonly input: string;
    readonly isError: boolean;
}
/** The id of a Loop for its body, `undefined` for the flow itself. */
export type Scope = string | undefined;
export interface LoopScopes<E extends LoopGraphEdge = LoopGraphEdge> {
    /** The scopes in which a step runs. */
    scopesOf(stepId: string): readonly Scope[];
    /** The edges that count for a step in one of its scopes. */
    edgesInto(stepId: string, scope: Scope): readonly E[];
    /** The steps in the body of a loop, with those of the loops in it. */
    bodyOf(loopId: string): ReadonlySet<string>;
    /** The loops around what runs in a scope, the innermost first. Empty for the flow. */
    loopsAround(scope: Scope): readonly string[];
    /** The steps that a body uses and that run in the scope of its Loop, so before it. */
    sourcesOf(loopId: string): readonly string[];
}
export declare function loopScopes<E extends LoopGraphEdge>(loops: readonly LoopPair[], edges: readonly E[]): LoopScopes<E>;
