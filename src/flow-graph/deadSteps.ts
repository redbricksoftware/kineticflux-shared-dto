import type { ComponentManifestDTO } from '../components/component.dto.js';
import type { FlowGraph, FlowNode } from '../runs/flow.entity.js';
import { ComponentKindENUM } from '../shared/enums/componentKind.enum.js';
import { FlowEdgeKindENUM } from '../shared/enums/flowEdgeKind.enum.js';
import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import type { FlowGraphWarning } from '../validators/types.js';
import { analyzeJoins, type JoinEdge, type JoinStep } from './joinAnalysis.js';
import { loopScopes } from './loopBody.js';

const LOOP = 'core.loop';
const LOOP_END = 'core.loop-end';
const FLOW_RETURN = 'core.flow_return';
/** What the engine hands to the first steps of a loop body, by input name. */
const ITERATION_INPUTS: ReadonlySet<string> = new Set(['item', 'index', 'total']);

type ManifestLookup = (componentId: string) => ComponentManifestDTO | undefined;

/** How the outputs of a component deliver, for `analyzeJoins`. */
export function joinStepOf(id: string, manifest: Pick<ComponentManifestDTO, 'outputs'> | undefined, componentId: string): JoinStep {
  // `item` drives the loop body, which is a graph of its own.
  if (componentId === LOOP) return { id, deadOutputs: ['item'] };
  const exclusiveOutputs = (manifest?.outputs ?? []).flatMap((o) => (o.type === 'HANDLE' && o.conditionalOutput === true ? [o.name] : []));
  return exclusiveOutputs.length > 0 ? { id, exclusiveOutputs } : { id };
}

/** The edges between the steps of a graph, for `analyzeJoins` and `loopScopes`. */
export function joinEdgesOf(graph: Pick<FlowGraph, 'nodes' | 'edges'>, manifestOf: ManifestLookup): JoinEdge[] {
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
  return graph.edges.filter((e) => nodeById.has(e.source) && nodeById.has(e.target)).map((e): JoinEdge => {
    const output = e.sourceHandle ?? '';
    const errorPort = manifestOf(componentIdOf(nodeById.get(e.source)!))?.outputs.find((o) => o.type === 'HANDLE' && o.errorPort === true);
    return {
      from: e.source, output, to: e.target, input: e.targetHandle ?? '',
      isError: e.data?.kind === FlowEdgeKindENUM.ERROR || (errorPort !== undefined && errorPort.name === output),
    };
  });
}

/**
 * Steps that no run can ever execute successfully: no combination of outcomes both
 * starts them (THE JOIN RULE in joinAnalysis.ts) and supplies every required input.
 * An input counts as supplied by a literal, a default, or an edge that delivers.
 * A required input that only the user can type is left to MISSING_REQUIRED_INPUT.
 *
 * These are warnings. The rest of the flow works, so publishing is not refused.
 */
export function findDeadSteps(graph: FlowGraph, manifestOf: ManifestLookup): FlowGraphWarning[] {
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
  const edges = joinEdgesOf(graph, manifestOf);
  const loops = graph.nodes.flatMap((n) => {
    const endId = n.data?.['endVertexId'];
    return componentIdOf(n) === LOOP && typeof endId === 'string' && nodeById.has(endId) ? [{ loopId: n.id, endId }] : [];
  });
  const scopes = loopScopes(loops, edges);

  // A step that runs in several scopes is dead when it is dead in all of them.
  const found = new Map<string, FlowGraphWarning[]>();
  for (const scope of [undefined, ...loops.map((l) => l.loopId)]) {
    const inside = scope === undefined ? undefined : scopes.bodyOf(scope);
    const nodes = inside ? graph.nodes.filter((n) => inside.has(n.id)) : graph.nodes;
    const own = nodes.filter((n) => scopes.scopesOf(n.id).includes(scope));
    const ownIds = new Set(own.map((n) => n.id));
    const ids = new Set(nodes.map((n) => n.id));
    // A step of a loop further in keeps its edges here: the scope of its Loop does not run it.
    const into = nodes.flatMap((n) => (ownIds.has(n.id) ? scopes.edgesInto(n.id, scope) : edges.filter((e) => e.to === n.id && ids.has(e.from))));
    const sources = new Set(into.map((e) => e.from).filter((id) => !ids.has(id)));
    const judged = own.filter((n) => componentIdOf(n) !== LOOP_END);
    for (const warning of deadStepsIn(nodes, into, judged, graph.nodes.filter((n) => sources.has(n.id)), manifestOf)) {
      found.set(warning.nodeId!, [...(found.get(warning.nodeId!) ?? []), warning]);
    }
  }
  return graph.nodes.flatMap((n) => {
    const warnings = found.get(n.id) ?? [];
    return warnings.length === scopes.scopesOf(n.id).length ? warnings.slice(0, 1) : [];
  });
}

function deadStepsIn(
  nodes: readonly FlowNode[],
  edges: readonly JoinEdge[],
  own: readonly FlowNode[],
  /** For a loop body: the Loop and the steps outside whose values come in. They have run before. */
  outside: readonly FlowNode[],
  manifestOf: ManifestLookup,
): FlowGraphWarning[] {
  const wired = new Map<string, Set<string>>(nodes.map((n) => [n.id, new Set()]));
  for (const e of edges) wired.get(e.to)!.add(e.input);
  const outsideIds = new Set(outside.map((n) => n.id));
  const fedInside = new Set(edges.filter((e) => !outsideIds.has(e.from)).map((e) => e.to));
  const needed = new Map(nodes.map((node): [string, string[]] => {
    const manifest = manifestOf(componentIdOf(node));
    const inputs = wired.get(node.id)!;
    // A trigger gets its inputs from the event that starts the run.
    if (!manifest || manifest.kind === ComponentKindENUM.TRIGGER) return [node.id, []];
    const startsIteration = outside.length > 0 && !fedInside.has(node.id);
    return [node.id, requiredInputs(node, manifest, inputs).filter((name) => !(startsIteration && ITERATION_INPUTS.has(name)))];
  }));
  const joins = analyzeJoins([...nodes.map((n) => ({
    ...joinStepOf(n.id, manifestOf(componentIdOf(n)), componentIdOf(n)),
    // A required input with nothing wired to it makes the step fail, so its error edges do deliver.
    needs: needed.get(n.id)!.filter((name) => wired.get(n.id)!.has(name)),
  // Without its type: `item` of a Loop delivers inside its body.
  })), ...outside.map((n) => joinStepOf(n.id, manifestOf(componentIdOf(n)), ''))], edges);

  return own.flatMap((node): FlowGraphWarning[] => {
    const manifest = manifestOf(componentIdOf(node));
    if (!manifest || manifest.kind === ComponentKindENUM.TRIGGER) return [];
    const inputs = needed.get(node.id)!;
    if (joins.canRunWith(node.id, inputs)) return [];
    if (!joins.canRunWith(node.id, [])) return [{ code: 'STEP_NEVER_RUNS', nodeId: node.id, inputNames: [] }];
    const never = inputs.filter((name) => !joins.canRunWith(node.id, [name]));
    return [{ code: 'STEP_NEVER_RUNS', nodeId: node.id, inputNames: never.length > 0 ? never : inputs }];
  });
}

/** The required inputs that depend on an edge. */
function requiredInputs(node: FlowNode, manifest: ComponentManifestDTO, wired: ReadonlySet<string>): string[] {
  const valueOf = (name: string): unknown => {
    const input = manifest.inputs.find((i) => i.name === name) as { value?: unknown } | undefined;
    return node.data[name] ?? input?.value;
  };
  const names = manifest.inputs.flatMap((input) => {
    if (input.required !== true || input.type === InputTypeENUM.SECRET || input.type === InputTypeENUM.SECRET_FILE) return [];
    if (input.type !== InputTypeENUM.HANDLE && !wired.has(input.name)) return [];
    const active = Object.entries(input.activeWhen ?? {}).every(([name, value]) => !wired.has(name) && valueOf(name) === value);
    const value = valueOf(input.name);
    return active && (value === undefined || value === null || value === '') ? [input.name] : [];
  });
  const fields = componentIdOf(node) === FLOW_RETURN ? node.data['__fields'] : undefined;
  if (Array.isArray(fields)) {
    for (const field of fields as ({ name?: unknown; required?: unknown } | null)[]) {
      if (typeof field?.name === 'string' && field.required === true && node.data[field.name] === undefined) names.push(field.name);
    }
  }
  return names;
}

function componentIdOf(node: FlowNode): string {
  const id = node.data?.['componentId'];
  return typeof id === 'string' ? id : '';
}
