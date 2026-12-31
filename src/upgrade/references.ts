import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import type { ComponentManifestDTO } from '../components/component.dto.js';
import { formatPathStep } from '../template-expressions/grammar.js';
import type { MovedPath } from './types.js';

/** What a step gives has new places: outputs by old name, then paths, whose outputs have the new names. */
export interface OutputMoves {
  readonly outputs: ReadonlyMap<string, string>;
  readonly paths: readonly MovedPath[];
}
export type MovesByStep = ReadonlyMap<string, OutputMoves>;

/** Something in a step was changed: the old name of an output, or a moved path. */
type Found = (step: string, what: string | MovedPath) => void;

/** The types in which the engine puts in variables. */
const WITH_VARIABLES: ReadonlySet<string> = new Set([InputTypeENUM.STRING, InputTypeENUM.MULTILINE_STRING, InputTypeENUM.DATA]);

const PATH_STEP = String.raw`(?:\.[A-Za-z_$][\w$]*|\[(?:\d+|'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")\])`;
const PATH_STEPS = new RegExp(PATH_STEP, 'g');
/** The step and the path of `{{step.output.field['any name'][0]…}}`. */
const REFERENCE = new RegExp(String.raw`(\{\{[ \t]*)([\w$-]+)(${PATH_STEP}+)`, 'g');

/** null: the place in a list. */
function nameOf(step: string): string | null {
  if (step.startsWith('.')) return step.slice(1);
  if (/^\[\d/.test(step)) return null;
  return step.slice(2, -2).replace(/\\([\s\S])/g, (_all, char: string) => (char === 'n' ? '\n' : char === 't' ? '\t' : char));
}

/** Can this field hold `{{…}}` of the engine? With `templateExpressions: false` the braces belong to the component. */
const hasVariables = (input: ComponentManifestDTO['inputs'][number]): boolean =>
  WITH_VARIABLES.has(input.type) && !('templateExpressions' in input && input.templateExpressions === false);

/** Does `path` begin with `from`, or is it the same with `isExact`? */
export const isWithin = (path: readonly (string | null)[], { from, exact: isExact }: Pick<MovedPath, 'from' | 'exact'>): boolean =>
  (isExact === true ? path.length === from.length : path.length >= from.length) && from.every((name, at) => path[at] === name);

function inText(text: string, moves: MovesByStep, found: Found): string {
  if (!text.includes('{{')) return text;
  return text.replace(REFERENCE, (all, open: string, step: string, path: string) => {
    const own = moves.get(step);
    if (!own) return all;
    const parts = path.match(PATH_STEPS) ?? [];
    const names = parts.map(nameOf);
    const output = names[0] ?? '';
    const renamed = own.outputs.get(output);
    if (renamed !== undefined) names[0] = renamed;
    const [longest] = own.paths.filter((move) => isWithin(names, move)).sort((a, b) => b.from.length - a.from.length);
    if (renamed === undefined && longest === undefined) return all;
    if (renamed !== undefined) found(step, output);
    if (longest !== undefined) found(step, longest);
    const start = longest?.to ?? [renamed ?? output];
    return `${open}${step}${start.map((name, at) => (name === null ? parts[at] : formatPathStep({ kind: 'prop', name }))).join('')}${parts.slice(longest?.from.length ?? 1).join('')}`;
  });
}

/** A Data Mapper keeps the step and the output that it reads as two fields. */
function inMapping(value: unknown, moves: MovesByStep, found: Found): unknown {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return value;
  const old = value as Record<string, unknown>;
  let next = old;
  for (const [key, part] of Object.entries(old)) {
    if (part === null || typeof part !== 'object') continue;
    const { kind, vertexId, outputName } = part as Record<string, unknown>;
    if (kind !== 'upstream' || typeof vertexId !== 'string' || typeof outputName !== 'string') continue;
    const to = moves.get(vertexId)?.outputs.get(outputName);
    if (to === undefined) continue;
    found(vertexId, outputName);
    next = { ...next, [key]: { ...part, outputName: to } };
  }
  return next;
}

/** The data of a step with the new places of what it reads; the same object when it reads nothing that moved. */
export function withMovedReferences(
  data: Record<string, unknown>,
  manifest: ComponentManifestDTO,
  moves: MovesByStep,
  found: (step: string, what: string | MovedPath, input: string) => void,
): Record<string, unknown> {
  let next = data;
  for (const input of manifest.inputs) {
    const value = data[input.name];
    const note: Found = (step, what) => { found(step, what, input.name); };
    let moved = value;
    if (input.type === InputTypeENUM.DATA_MAPPER_CONFIG) moved = inMapping(value, moves, note);
    else if (typeof value === 'string' && hasVariables(input)) moved = inText(value, moves, note);
    if (moved !== value) next = { ...next, [input.name]: moved };
  }
  return next;
}

/** What a step reads of other steps in its fields, with the path of each: `['output', 'field']`. */
export function referencesIn(data: Record<string, unknown>, manifest: ComponentManifestDTO): { step: string; input: string; path: (string | null)[] }[] {
  return manifest.inputs.flatMap((input) => {
    const value = data[input.name];
    if (typeof value !== 'string' || !value.includes('{{') || !hasVariables(input)) return [];
    return [...value.matchAll(REFERENCE)].map(([, , step = '', path = '']) => ({ step, input: input.name, path: (path.match(PATH_STEPS) ?? []).map(nameOf) }));
  });
}
