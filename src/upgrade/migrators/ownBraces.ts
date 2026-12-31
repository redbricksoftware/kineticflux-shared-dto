import { parseTemplate } from '../../template-expressions/parser.js';
import type { RefSegment, Segment } from '../../template-expressions/grammar.js';
import type { Migrator, MigratorStep } from '../types.js';

/**
 * Logger and Template Render read the braces of their text themselves since version 2: a name there is
 * a field of Data. Before, `{{step.output}}` was filled in with the output of that step.
 */
type Data = Pick<MigratorStep, 'wired' | 'steps'>;

/** The text in parts, when version 1 could fill it in: every name in it is a step, the time or the item of a loop. */
function partsOf(text: unknown, steps: ReadonlySet<string>): readonly Segment[] | undefined {
  if (typeof text !== 'string' || !text.includes('{{')) return undefined;
  const parsed = parseTemplate(text);
  if (!parsed.ok) return undefined;
  const isKnown = (part: Segment): boolean => part.kind === 'literal' || steps.has(part.nodeId) || part.nodeId === 'now' || part.nodeId === '$loop';
  return parsed.segments.every(isKnown) ? parsed.segments : undefined;
}

/** The path in Data of the same value, or undefined when Data does not surely have it. */
function pathInData(ref: RefSegment, { wired }: Data): string | undefined {
  const [source, ...others] = wired.get('data') ?? [];
  const [output, ...path] = ref.path;
  if (!source || others.length > 0 || ref.nodeId !== source.step || output?.kind !== 'prop' || output.name !== source.output) return undefined;
  const names = path.map((step) => (step.kind === 'prop' && /^\w+$/.test(step.name) ? step.name : undefined));
  return names.length > 0 && names.every((name) => name !== undefined) && ref.filters.length === 0 ? names.join('.') : undefined;
}

function rewritten(parts: readonly Segment[], step: Data, braces: (path: string) => string): string | undefined {
  const texts = parts.map((part) => {
    if (part.kind === 'literal') return part.text;
    const path = pathInData(part, step);
    return path === undefined ? undefined : braces(path);
  });
  return texts.every((text) => text !== undefined) ? texts.join('') : undefined;
}

const REASON = 'A variable in this text is a field of Data now, not the output of a step. Bring the values in Data, and write their names, such as {{name}}.';

export const logger2: Migrator = ({ values, wired, steps }) => {
  const parts = partsOf(values.message, steps);
  if (!parts) return { values: { ...values } };
  const message = rewritten(parts, { wired, steps }, (path) => `{{${path}}}`);
  return message === undefined
    ? { values: { ...values }, notes: [{ kind: 'decide', input: 'message', about: 'value', reason: REASON }] }
    : { values: { ...values, message }, notes: [{ kind: 'changed', input: 'message', text: 'A variable in the message is a field of Data now. It gives the same value.' }] };
};

/** Always asked: a template writes a value that is a list or an object in another way than version 1 did. */
export const templateRender2: Migrator = ({ values, wired, steps }) => {
  const parts = partsOf(values.template, steps);
  if (!parts) return { values: { ...values } };
  // Three braces: version 1 did not escape the value for HTML.
  const proposed = rewritten(parts, { wired, steps }, (path) => `{{{${path}}}}`);
  return { values: { ...values }, notes: [{ kind: 'decide', input: 'template', about: 'value', reason: REASON, ...(proposed === undefined ? {} : { proposed }) }] };
};
