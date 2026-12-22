import { ComponentKindENUM } from '../shared/enums/componentKind.enum.js';
import { FlowEdgeKindENUM } from '../shared/enums/flowEdgeKind.enum.js';
import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import { analyzeJoins } from './joinAnalysis.js';
const LOOP = 'core.loop';
const LOOP_END = 'core.loop-end';
const FLOW_RETURN = 'core.flow_return';
/** What the engine hands to the first steps of a loop body, by input name. */
const ITERATION_INPUTS = new Set(['item', 'index', 'total']);
/** How the outputs of a component deliver, for `analyzeJoins`. */
export function joinStepOf(id, manifest, componentId) {
    // `item` drives the loop body, which is a graph of its own.
    if (componentId === LOOP)
        return { id, deadOutputs: ['item'] };
    const exclusiveOutputs = (manifest?.outputs ?? []).flatMap((o) => (o.type === 'HANDLE' && o.conditionalOutput === true ? [o.name] : []));
    return exclusiveOutputs.length > 0 ? { id, exclusiveOutputs } : { id };
}
/**
 * Steps that no run can ever execute successfully: no combination of outcomes both
 * starts them (THE JOIN RULE in joinAnalysis.ts) and supplies every required input.
 * An input counts as supplied by a literal, a default, or an edge that delivers.
 * A required input that only the user can type is left to MISSING_REQUIRED_INPUT.
 *
 * These are warnings. The rest of the flow works, so publishing is not refused.
 */
export function findDeadSteps(graph, manifestOf) {
    const warnings = [];
    const body = innermostBodies(graph);
    for (const loopId of new Set([undefined, ...body.values()])) {
        const nodes = graph.nodes.filter((n) => loopId === undefined || body.get(n.id) === loopId || isNestedIn(body, n.id, loopId));
        const ids = new Set(nodes.map((n) => n.id));
        const edges = graph.edges.filter((e) => ids.has(e.source) && ids.has(e.target));
        const own = nodes.filter((n) => body.get(n.id) === loopId && componentIdOf(n) !== LOOP_END);
        warnings.push(...deadStepsIn(nodes, edges, own, loopId !== undefined, manifestOf));
    }
    return warnings;
}
function deadStepsIn(nodes, edges, own, inLoop, manifestOf) {
    const nodeById = new Map(nodes.map((n) => [n.id, n]));
    const wired = new Map(nodes.map((n) => [n.id, new Set()]));
    const joinEdges = edges.map((e) => {
        const output = e.sourceHandle ?? '';
        const input = e.targetHandle ?? '';
        wired.get(e.target).add(input);
        const errorPort = manifestOf(componentIdOf(nodeById.get(e.source)))?.outputs.find((o) => o.type === 'HANDLE' && o.errorPort === true);
        return { from: e.source, output, to: e.target, input, isError: e.data?.kind === FlowEdgeKindENUM.ERROR || (errorPort !== undefined && errorPort.name === output) };
    });
    const needed = new Map(nodes.map((node) => {
        const manifest = manifestOf(componentIdOf(node));
        const inputs = wired.get(node.id);
        // A trigger gets its inputs from the event that starts the run.
        if (!manifest || manifest.kind === ComponentKindENUM.TRIGGER)
            return [node.id, []];
        const startsIteration = inLoop && inputs.size === 0;
        return [node.id, requiredInputs(node, manifest, inputs).filter((name) => !(startsIteration && ITERATION_INPUTS.has(name)))];
    }));
    const joins = analyzeJoins(nodes.map((n) => ({
        ...joinStepOf(n.id, manifestOf(componentIdOf(n)), componentIdOf(n)),
        // A required input with nothing wired to it makes the step fail, so its error edges do deliver.
        needs: needed.get(n.id).filter((name) => wired.get(n.id).has(name)),
    })), joinEdges);
    return own.flatMap((node) => {
        const manifest = manifestOf(componentIdOf(node));
        if (!manifest || manifest.kind === ComponentKindENUM.TRIGGER)
            return [];
        const inputs = needed.get(node.id);
        if (joins.canRunWith(node.id, inputs))
            return [];
        if (!joins.canRunWith(node.id, []))
            return [{ code: 'STEP_NEVER_RUNS', nodeId: node.id, inputNames: [] }];
        const never = inputs.filter((name) => !joins.canRunWith(node.id, [name]));
        return [{ code: 'STEP_NEVER_RUNS', nodeId: node.id, inputNames: never.length > 0 ? never : inputs }];
    });
}
/** The required inputs that depend on an edge. */
function requiredInputs(node, manifest, wired) {
    const valueOf = (name) => {
        const input = manifest.inputs.find((i) => i.name === name);
        return node.data[name] ?? input?.value;
    };
    const names = manifest.inputs.flatMap((input) => {
        if (input.required !== true || input.type === InputTypeENUM.SECRET || input.type === InputTypeENUM.SECRET_FILE)
            return [];
        if (input.type !== InputTypeENUM.HANDLE && !wired.has(input.name))
            return [];
        const active = Object.entries(input.activeWhen ?? {}).every(([name, value]) => !wired.has(name) && valueOf(name) === value);
        const value = valueOf(input.name);
        return active && (value === undefined || value === null || value === '') ? [input.name] : [];
    });
    const fields = componentIdOf(node) === FLOW_RETURN ? node.data['__fields'] : undefined;
    if (Array.isArray(fields)) {
        for (const field of fields) {
            if (typeof field?.name === 'string' && field.required === true && node.data[field.name] === undefined)
                names.push(field.name);
        }
    }
    return names;
}
function componentIdOf(node) {
    const id = node.data?.['componentId'];
    return typeof id === 'string' ? id : '';
}
/**
 * The loop whose body a step belongs to. The body is everything on a path from the
 * Loop's `item` output to its Loop End, as in the runner's `Graph.subGraphFrom`.
 */
function innermostBodies(graph) {
    const bodies = graph.nodes.flatMap((loop) => {
        const end = loop.data?.['endVertexId'];
        if (componentIdOf(loop) !== LOOP || typeof end !== 'string')
            return [];
        const after = reach(graph.edges.filter((e) => e.source === loop.id && e.sourceHandle === 'item').map((e) => e.target), graph, 'source', 'target', end);
        const before = reach([end], graph, 'target', 'source');
        return [{ loopId: loop.id, members: new Set([...after].filter((id) => before.has(id) && id !== end && id !== loop.id)) }];
    });
    // Larger bodies first, so that the innermost loop is the one that stays.
    bodies.sort((a, b) => b.members.size - a.members.size);
    return new Map(bodies.flatMap(({ loopId, members }) => [...members].map((id) => [id, loopId])));
}
function reach(from, graph, near, far, stopAt) {
    const next = new Map();
    for (const e of graph.edges) {
        const list = next.get(e[near]);
        if (list)
            list.push(e[far]);
        else
            next.set(e[near], [e[far]]);
    }
    const seen = new Set(from);
    // The loop also visits the ids it adds.
    for (const id of seen)
        if (id !== stopAt)
            for (const other of next.get(id) ?? [])
                seen.add(other);
    return seen;
}
/** Is the step inside a loop that is itself, at any depth, in the body of `loopId`? */
function isNestedIn(body, id, loopId) {
    const seen = new Set();
    for (let loop = body.get(id); loop !== undefined && !seen.has(loop); loop = body.get(loop)) {
        if (loop === loopId)
            return true;
        seen.add(loop);
    }
    return false;
}
