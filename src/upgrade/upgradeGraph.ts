import type { ComponentManifestDTO } from '../components/component.dto.js';
import { COMPONENT_NODE_TYPE } from '../components/component-node.dto.js';
import { CHANGED_FIELDS, type ChangedFields } from './changedFields.js';
import { MIGRATORS, UNSTAMPED_DEFAULTS } from './migrators/index.js';
import { isWithin, referencesIn, withMovedReferences, type OutputMoves } from './references.js';
import type { GraphUpgrade, MigratorRegistry, Reader, StepUpgrade, UnstampedDefaults, UpgradableEdge, UpgradableGraph, UpgradableNode, UpgradeOptions } from './types.js';
import { planStep, versionOf, withMovedValues, type StepPlan, type StepWires } from './upgradeStep.js';

const manifestOf = (node: UpgradableNode, manifests: ReadonlyMap<string, ComponentManifestDTO>): ComponentManifestDTO | undefined =>
  node.type === COMPONENT_NODE_TYPE && typeof node.data?.['componentId'] === 'string' ? manifests.get(node.data['componentId']) : undefined;

/** Another version than the live one. A step without a version can only be old when there was an older one. */
function isOther(node: UpgradableNode, manifest: ComponentManifestDTO): boolean {
  const stamp = versionOf(node.data?.['componentVersion']);
  return stamp === null ? manifest.version > 1 : stamp !== manifest.version;
}

function group(edges: readonly UpgradableEdge[], key: 'source' | 'target'): Map<string, UpgradableEdge[]> {
  const byStep = new Map<string, UpgradableEdge[]>();
  for (const edge of edges) {
    const list = byStep.get(edge[key]);
    if (list) list.push(edge);
    else byStep.set(edge[key], [edge]);
  }
  return byStep;
}

/** What the fields of all steps read, by the step that they read. */
function readsByStep(nodes: readonly UpgradableNode[], manifests: ReadonlyMap<string, ComponentManifestDTO>): Map<string, { reader: Reader; path: (string | null)[] }[]> {
  const byStep = new Map<string, { reader: Reader; path: (string | null)[] }[]>();
  for (const node of nodes) {
    const manifest = manifestOf(node, manifests);
    if (!manifest || !node.data) continue;
    for (const { step, input, path } of referencesIn(node.data, manifest)) {
      const read = { reader: { nodeId: node.id, input }, path };
      const list = byStep.get(step);
      if (list) list.push(read);
      else byStep.set(step, [read]);
    }
  }
  return byStep;
}

/**
 * Moves the steps of a saved graph to the live versions of their components: values, wires, and the
 * references in other steps. Used before each run and for the preview in the editor, so both give the
 * same. It never changes `graph`, and gives the same object back when nothing is to be done. A step
 * that cannot be moved without a person stays exactly as it was, but for UNSTAMPED_DEFAULTS. (D122)
 */
export function upgradeGraph<G extends UpgradableGraph>(
  graph: G,
  manifests: ReadonlyMap<string, ComponentManifestDTO>,
  options: UpgradeOptions = {},
  /** Only tests pass their own. */
  migrators: MigratorRegistry = MIGRATORS,
  changed: Readonly<Record<string, ChangedFields>> = CHANGED_FIELDS,
  unstampedDefaults: UnstampedDefaults = UNSTAMPED_DEFAULTS,
): GraphUpgrade<G> {
  const others = graph.nodes.filter((node) => {
    const manifest = manifestOf(node, manifests);
    return manifest !== undefined && isOther(node, manifest) && (options.only?.has(node.id) ?? true);
  });
  if (others.length === 0) return { graph, steps: [] };

  const into = group(graph.edges, 'target');
  const from = group(graph.edges, 'source');
  const references = readsByStep(graph.nodes, manifests);
  const readersOf = (id: string): StepWires['readers'] => (place) => [
    ...(from.get(id) ?? []).flatMap((edge) => (isWithin([edge.sourceHandle ?? ''], place) ? [{ nodeId: edge.target, input: edge.targetHandle ?? '' }] : [])),
    ...(references.get(id) ?? []).flatMap(({ reader, path }) => (isWithin(path, place) ? [reader] : [])),
  ].filter((reader, at, all) => all.findIndex((other) => other.nodeId === reader.nodeId && other.input === reader.input) === at);
  const ids = new Set(graph.nodes.map((node) => node.id));
  const steps: StepUpgrade[] = [];
  const moved = new Map<string, NonNullable<StepPlan['moved']>>();
  for (const node of others) {
    const manifest = manifestOf(node, manifests);
    if (!manifest) continue;
    const { report, moved: next } = planStep(
      node, manifest, migrators[manifest.componentId] ?? {},
      { into: into.get(node.id) ?? [], from: from.get(node.id) ?? [], readers: readersOf(node.id), references: references.get(node.id) ?? [], steps: ids },
      options.decisions?.[node.id] ?? {}, options.unstamped?.[node.id],
      Object.hasOwn(changed, manifest.componentId) ? changed[manifest.componentId] ?? {} : {},
      Object.hasOwn(unstampedDefaults, manifest.componentId) ? unstampedDefaults[manifest.componentId] ?? {} : {},
    );
    steps.push(report);
    if (next) moved.set(node.id, next);
  }
  if (moved.size === 0) return { graph, steps };

  const moves = new Map([...moved].flatMap(([id, { outputs, paths }]) => (outputs.size > 0 || paths.length > 0 ? [[id, { outputs, paths } satisfies OutputMoves] as const] : [])));
  const byId = new Map(steps.map((step) => [step.nodeId, step]));
  const referencesOf = (id: string, what: Parameters<Parameters<typeof withMovedReferences>[3]>[1]): Reader[] | undefined => {
    const step = byId.get(id);
    return (typeof what === 'string' ? step?.outputs.find((output) => output.from === what) : step?.paths.find((path) => path.from === what.from))?.references;
  };

  const edges = graph.edges.map((edge) => {
    const output = moves.get(edge.source)?.outputs.get(edge.sourceHandle ?? '');
    const input = moved.get(edge.target)?.inputs.get(edge.targetHandle ?? '');
    const note = output === undefined ? undefined : byId.get(edge.source)?.outputs.find((renamed) => renamed.from === edge.sourceHandle);
    if (note) note.wires += 1;
    return output === undefined && input === undefined
      ? edge
      : { ...edge, ...(output === undefined ? {} : { sourceHandle: output }), ...(input === undefined ? {} : { targetHandle: input }) };
  });
  const nodes = graph.nodes.map((node) => {
    const own = moved.get(node.id)?.data ?? node.data;
    const manifest = moves.size > 0 ? manifestOf(node, manifests) : undefined;
    const data = manifest && own
      ? withMovedReferences(own, manifest, moves, (step, what, input) => {
          const references = referencesOf(step, what);
          if (references && !references.some((r) => r.nodeId === node.id && r.input === input)) references.push({ nodeId: node.id, input });
        })
      : own;
    return data === undefined || data === node.data ? node : { ...node, data };
  });
  return { graph: { ...graph, nodes, edges }, steps };
}

const STOPS: ReadonlySet<StepUpgrade['status']> = new Set(['decide', 'review', 'failed', 'newer']);

/** A run of this step must not begin, and a flow with it must not be published. */
export const stopsRun = (step: StepUpgrade): boolean => STOPS.has(step.status);

/**
 * Saved outputs of the steps, by step, under the new names and at the new places. An attempt before
 * this one may have run with the older version. A name that is there already stays.
 */
export function renameOutputs(outputs: Readonly<Record<string, unknown>>, steps: readonly StepUpgrade[]): Record<string, unknown> {
  const next = { ...outputs };
  for (const step of steps) {
    const saved = next[step.nodeId];
    if (step.status !== 'upgraded' || saved === null || typeof saved !== 'object' || Array.isArray(saved)) continue;
    const moved: Record<string, unknown> = { ...saved };
    for (const { from, to } of step.outputs) {
      if (!Object.hasOwn(moved, from)) continue;
      if (!Object.hasOwn(moved, to)) moved[to] = moved[from];
      delete moved[from];
    }
    next[step.nodeId] = withMovedValues(moved, step.paths);
  }
  return next;
}
