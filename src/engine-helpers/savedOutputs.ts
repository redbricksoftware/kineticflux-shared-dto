import { ERROR_OUTPUT_HANDLE, type ComponentManifestDTO } from '../components/component.dto.js';
import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import { parseTemplate } from '../template-expressions/parser.js';
import type { GraphData } from './graphTypes.js';
import { resolveRepeatSafety, type RepeatSafetyDeclaration } from './repeatSafetyPure.js';

/** What `savedOutputsToMakeAgain` asks about a component. */
export interface SavedOutputComponent {
  manifest: ComponentManifestDTO | undefined;
  repeatSafety?: RepeatSafetyDeclaration | undefined;
}

/**
 * A saved output lacks live connections, files and other secrets. When a step that runs now
 * needs one of those, by a wire or by a template, the step that makes it must run again. Not
 * if it writes: that would happen twice. (runner-157-05)
 *
 * `saved` holds the outputs that would be taken over; every other step of the graph runs.
 * The answer is the ids of the steps in `saved` that must run after all. One rule for the
 * worker, which takes the outputs over, and for svc, which announces and saves them.
 */
export function savedOutputsToMakeAgain(
  graph: GraphData,
  saved: Readonly<Record<string, unknown>>,
  componentOf: (componentType: string) => SavedOutputComponent | undefined,
): Set<string> {
  const again = new Set<string>();
  const steps = new Map(graph.vertices.map((step) => [step.id, step]));
  const wiresInto = new Map<string, GraphData['edges']>();
  for (const edge of graph.edges) wiresInto.set(edge.toVertexId, [...(wiresInto.get(edge.toVertexId) ?? []), edge]);
  const outputOf = (id: string): Record<string, unknown> | undefined => {
    const output = Object.hasOwn(saved, id) ? saved[id] : undefined;
    return typeof output === 'object' && output !== null && !Array.isArray(output) ? (output as Record<string, unknown>) : undefined;
  };

  const running = graph.vertices.filter(({ id }) => outputOf(id) === undefined).map(({ id }) => id);
  for (const id of running) { // grows
    const step = steps.get(id)!;
    const wires = wiresInto.get(id) ?? [];
    const component = componentOf(step.componentType);
    const needs = wires.map((e) => ({ from: e.fromVertexId, output: e.fromOutput }));
    // The templates of a step without a wire are not resolved.
    if (wires.length > 0) needs.push(...templatesOf(step.config ?? {}, component?.manifest));
    for (const { from, output } of needs) {
      const seed = outputOf(from);
      if (seed === undefined || again.has(from) || Object.hasOwn(seed, output)) continue;
      const maker = steps.get(from);
      const makes = maker && componentOf(maker.componentType);
      const lacks = makes?.manifest?.outputs.some((o) => o.name === output && 'secret' in o && o.secret === true);
      // The packaged error of a handled failure is a complete output.
      if (!lacks || isPackagedError(seed)) continue;
      const safety = safetyBeforeRun(makes?.repeatSafety, maker?.config ?? {}, wiresInto.get(from) ?? []);
      if (safety !== 'read-only' && safety !== 'idempotent') continue;
      again.add(from);
      running.push(from);
    }
  }
  return again;
}

/** The outputs that the templates of a step read. */
function templatesOf(config: Record<string, unknown>, manifest: ComponentManifestDTO | undefined): { from: string; output: string }[] {
  return (manifest?.inputs ?? []).flatMap((input) => {
    const text = config[input.name];
    if (typeof text !== 'string' || !text.includes('{{')) return [];
    if (input.type !== InputTypeENUM.STRING && input.type !== InputTypeENUM.MULTILINE_STRING && input.type !== InputTypeENUM.DATA) return [];
    if ('templateExpressions' in input && input.templateExpressions === false) return [];
    const parsed = parseTemplate(text);
    if (!parsed.ok) return [];
    return parsed.segments.flatMap((segment) => {
      const first = segment.kind === 'ref' ? segment.path[0] : undefined;
      return segment.kind === 'ref' && first?.kind === 'prop' ? [{ from: segment.nodeId, output: first.name }] : [];
    });
  });
}

function isPackagedError(seed: Record<string, unknown>): boolean {
  const keys = Object.keys(seed);
  return keys.length === 1 && keys[0] === ERROR_OUTPUT_HANDLE;
}

/** The answer from the settings alone. `unsafe` if it depends on a value that only the run knows. */
function safetyBeforeRun(
  declared: RepeatSafetyDeclaration | undefined,
  config: Record<string, unknown>,
  wires: GraphData['edges'],
): ReturnType<typeof resolveRepeatSafety> {
  const wired = new Set(wires.map((e) => e.toInput));
  let isKnown = true;
  const answer = resolveRepeatSafety(declared, new Proxy(config, {
    get: (target, name) => {
      const value = typeof name === 'string' ? target[name] : undefined;
      if (wired.has(String(name)) || (typeof value === 'string' && value.includes('{{'))) isKnown = false;
      return value;
    },
  }));
  return isKnown ? answer : 'unsafe';
}
