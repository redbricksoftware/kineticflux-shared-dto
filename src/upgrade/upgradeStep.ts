import type { ComponentManifestDTO, InputDefinitionDTO } from '../components/component.dto.js';
import type { ValidationError } from '../validators/types.js';
import { ERROR_OUTPUT_HANDLE } from '../components/component.dto.js';
import { STEP_DATA_KEYS } from '../components/component-node.dto.js';
import { VERTEX_SAMPLE_OUTPUTS_KEY } from '../components/component-sample.dto.js';
import { FlowEdgeKindENUM } from '../shared/enums/flowEdgeKind.enum.js';
import { InputTypeENUM } from '../shared/enums/inputType.enum.js';
import { applyDefaultInputs, inputIsActive } from './helpers/defaultInputs.js';
import { validateInputValuesAgainstManifest } from './helpers/validateInputValuesAgainstManifest.js';
import type { ChangedFields } from './changedFields.js';
import type {
  Migrator, MigratorNote, MovedPath, Reader, StepUpgrade, StepValues, UpgradableEdge, UpgradableNode, UpgradeChange, UpgradeDecision, UpgradeQuestion,
} from './types.js';

export interface StepWires {
  readonly into: readonly UpgradableEdge[];
  readonly from: readonly UpgradableEdge[];
  /** The ids of all steps. */
  readonly steps: ReadonlySet<string>;
  /** The fields of other steps that read something of this one, with the path. */
  readonly references: readonly { reader: Reader; path: readonly (string | null)[] }[];
  /** Who reads this place in what the step gives, by a wire or in a field. */
  readonly readers: (place: Pick<MovedPath, 'from' | 'exact'>) => Reader[];
}

export interface StepPlan {
  report: StepUpgrade;
  /** With the status `upgraded`, and with `unstamped` when a default was filled in. */
  moved?: {
    data: Record<string, unknown>;
    inputs: ReadonlyMap<string, string>;
    outputs: ReadonlyMap<string, string>;
    paths: readonly MovedPath[];
  };
}

/** A version is a whole number of at least 1. Anything else says nothing about how old a step is. */
export const versionOf = (stamp: unknown): number | null => (typeof stamp === 'number' && Number.isSafeInteger(stamp) && stamp >= 1 ? stamp : null);

const isEmpty = (value: unknown): boolean =>
  value === undefined || value === null || value === '' || (typeof value === 'object' && Object.keys(value).length === 0);

const SECRETS: ReadonlySet<string> = new Set([InputTypeENUM.SECRET, InputTypeENUM.SECRET_FILE]);
/** As the worker checks it before it asks for the secrets. */
const SECRET_ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const LOCKED: ReadonlySet<string> = new Set([InputTypeENUM.SECRET, InputTypeENUM.SECRET_FILE, InputTypeENUM.CONNECTOR_INSTANCE]);

/** Names over several versions: a to b, then b to c, is a to c and b to c. */
function addRenames(all: Map<string, string>, more: Readonly<Record<string, string>> | undefined): void {
  for (const [from, to] of Object.entries(more ?? {})) {
    for (const [first, last] of all) if (last === from) all.set(first, to);
    all.set(from, to);
  }
}

const same = (a: unknown, b: unknown): boolean => Object.is(a, b) || (typeof a === 'object' && typeof b === 'object' && JSON.stringify(a) === JSON.stringify(b));
const wireName = (edge: UpgradableEdge): string => edge.targetHandle ?? '';
const isErrorWire = (edge: UpgradableEdge): boolean => edge.data?.['kind'] === FlowEdgeKindENUM.ERROR || edge.sourceHandle === ERROR_OUTPUT_HANDLE;

/** The names that a step declares itself, beside those of its manifest. */
const declaredNames = (list: unknown): string[] =>
  Array.isArray(list) ? list.flatMap((field: unknown) => (typeof (field as { name?: unknown } | null)?.name === 'string' ? [(field as { name: string }).name] : [])) : [];

const EXPECTED: Readonly<Record<string, string>> = {
  string: 'a text', integer: 'a whole number', boolean: 'yes or no', 'string[]': 'a list', object: 'an object',
  secretRefId: 'a stored secret', connectorInstanceId: 'a connection', json: 'a value',
};

function reasonOf(error: ValidationError, label: string): string {
  if (error.code === 'INVALID_TYPE') return `"${label}" needs ${EXPECTED[error.expected] ?? error.expected} now, and the saved value is something else.`;
  if (error.code === 'INVALID_ENUM_VALUE') return `"${label}" no longer offers "${error.value}".`;
  return `"${label}" is required now.`;
}

const outputNames = (values: StepValues, manifest: ComponentManifestDTO): Set<string> =>
  new Set([...manifest.outputs.map((output) => output.name), ...declaredNames(values['__inputs'])]);

/** What does not fit the live component, apart from what a person said about it. */
function misfits(values: StepValues, manifest: ComponentManifestDTO, wires: StepWires, renames: { inputs: ReadonlyMap<string, string>; outputs: ReadonlyMap<string, string> }): UpgradeQuestion[] {
  const inputs = new Map(manifest.inputs.map((input) => [input.name, input]));
  const wired = new Set(wires.into.map((edge) => renames.inputs.get(wireName(edge)) ?? wireName(edge)));
  const questions = new Map<string, UpgradeQuestion>();
  const filled = applyDefaultInputs(values, manifest);
  for (const error of validateInputValuesAgainstManifest(filled, manifest)) {
    // A wire brings the value, which nobody knows yet.
    if (!('inputName' in error) || wired.has(error.inputName) || questions.has(error.inputName)) continue;
    questions.set(error.inputName, {
      input: error.inputName,
      about: error.code === 'MISSING_REQUIRED_INPUT' ? 'missing' : 'value',
      reason: reasonOf(error, inputs.get(error.inputName)?.displayName ?? error.inputName),
      ...(values[error.inputName] === undefined ? {} : { old: values[error.inputName] }),
    });
  }
  // The check above only asks for a text. A key or password typed in by hand is one too, and must not pass as the id of a stored secret.
  for (const input of manifest.inputs) {
    const value = values[input.name];
    if (!SECRETS.has(input.type) || typeof value !== 'string' || value === '' || SECRET_ID.test(value) || !inputIsActive(input, filled)) continue;
    questions.set(input.name, { input: input.name, about: 'value', reason: `"${input.displayName}" is a stored secret now. Choose or create one; what is typed in the step does not stay.` });
  }
  const fields = new Set(declaredNames(values['__fields']));
  for (const name of wired) {
    if (inputs.has(name) || fields.has(name)) continue;
    questions.set(name, { input: name, about: 'wire', reason: `The step has no field "${name}" any more. The wire to it needs another end.` });
  }
  const outputs = outputNames(values, manifest);
  for (const edge of wires.from) {
    const name = renames.outputs.get(edge.sourceHandle ?? '') ?? edge.sourceHandle ?? '';
    if (outputs.has(name) || isErrorWire(edge)) continue;
    questions.set(`output ${name}`, { input: name, about: 'output', reason: `The step has no output "${name}" any more. The wire from it needs another start.` });
  }
  for (const { reader, path: [old] } of wires.references) {
    if (typeof old !== 'string') continue;
    const name = renames.outputs.get(old) ?? old;
    if (outputs.has(name)) continue;
    const question = questions.get(`output ${name}`)
      ?? { input: name, about: 'output', reason: `The step has no output "${name}" any more. A field of another step still reads it.` };
    const readers = question.readers ?? [];
    questions.set(`output ${name}`, { ...question, readers: readers.some((r) => r.nodeId === reader.nodeId && r.input === reader.input) ? readers : [...readers, reader] });
  }
  return [...questions.values()];
}

/** Did a person settle it? An answer that does not fit is found by the check of the values afterwards. */
function isAnswered(question: UpgradeQuestion, decision: UpgradeDecision | undefined): boolean {
  if (!decision) return false;
  return 'value' in decision ? question.about === 'value' || question.about === 'missing' : question.about !== 'value' && question.about !== 'output';
}

function withoutSecret<T extends UpgradeChange | UpgradeQuestion>(entry: T, inputs: ReadonlyMap<string, InputDefinitionDTO>): T {
  const type = inputs.get('to' in entry && typeof entry.to === 'string' ? entry.to : entry.input)?.type;
  // A field that is gone can have been a secret, and nobody knows any more: its value is never passed on.
  if (type !== undefined && !LOCKED.has(type)) return entry;
  const { old: _old, new: _new, proposed: _proposed, ...rest } = entry as T & { old?: unknown; new?: unknown; proposed?: unknown };
  return { ...rest, secret: true } as T;
}

function changesOf(old: StepValues, next: StepValues, renames: ReadonlyMap<string, string>, notes: readonly MigratorNote[]): UpgradeChange[] {
  const changes: UpgradeChange[] = [];
  const renamedTo = new Set<string>();
  for (const [from, to] of renames) {
    if (old[from] === undefined || old[to] !== undefined || next[to] === undefined) continue;
    renamedTo.add(to);
    changes.push({ kind: 'renamed', input: from, to, old: old[from], new: next[to] });
  }
  const done = new Set(changes.map((change) => change.input));
  for (const input of new Set([...Object.keys(old), ...Object.keys(next)])) {
    if (done.has(input) || renamedTo.has(input) || same(old[input], next[input])) continue;
    if (next[input] === undefined) changes.push({ kind: 'removed', input, old: old[input] });
    else if (old[input] === undefined) changes.push({ kind: 'added', input, new: next[input] });
    else changes.push({ kind: 'changed', input, old: old[input], new: next[input] });
  }
  for (const note of notes) {
    if (note.kind !== 'changed') continue;
    const change = changes.find((c) => c.input === note.input || c.to === note.input);
    if (change) change.text = note.text;
  }
  return changes;
}

const isRecord = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value);
const at = (value: unknown, path: MovedPath['from']): unknown =>
  path.reduce<unknown>((inner, name) => (name !== null && isRecord(inner) && Object.hasOwn(inner, name) ? inner[name] : undefined), value);

/** A name beside the old one, in the same object or in each object of a list. What is there already stays. */
function withInnerName(value: unknown, [first, ...from]: MovedPath['from'], [same, ...to]: MovedPath['to']): unknown {
  if (first === undefined || first !== same) {
    const moved = at(value, first === undefined ? [] : [first, ...from]);
    return typeof same === 'string' && to.length === 0 && moved !== undefined && isRecord(value) && !Object.hasOwn(value, same) ? { ...value, [same]: moved } : value;
  }
  if (first === null) return Array.isArray(value) ? value.map((item) => withInnerName(item, from, to)) : value;
  if (!isRecord(value) || !Object.hasOwn(value, first)) return value;
  const inner = withInnerName(value[first], from, to);
  return inner === value[first] ? value : { ...value, [first]: inner };
}

/** Old outputs, by name, with the values at their new places. */
export function withMovedValues(outputs: Record<string, unknown>, paths: readonly MovedPath[]): Record<string, unknown> {
  let next = { ...outputs };
  for (const { from, to, exact: isExact } of paths) {
    // Those are outputs that old results have too.
    if (isExact === true) continue;
    const [output] = to;
    if (to.length > 1 || typeof output !== 'string') {
      next = withInnerName(next, from, to) as Record<string, unknown>;
      continue;
    }
    const value = at(outputs, from);
    if (value !== undefined) next[output] = value;
  }
  return next;
}

const reportOf = (node: UpgradableNode, manifest: ComponentManifestDTO): StepUpgrade => {
  const from = versionOf(node.data?.['componentVersion']);
  return {
    nodeId: node.id, componentId: manifest.componentId, from, to: manifest.version,
    status: 'upgraded', changes: [], questions: [], outputs: [], paths: [], faults: [],
    entries: manifest.changelog.filter((entry) => entry.breaking && entry.version > (from ?? 1) && entry.version <= manifest.version),
  };
};

/** Only fields that are left out, as `applyDefaultInputs` does in a run: an empty text or null was refused. */
function withUnstampedDefaults(values: StepValues, wires: StepWires, defaults: StepValues): StepValues {
  const wired = new Set(wires.into.map(wireName));
  const empty = Object.entries(defaults).filter(([input]) => values[input] === undefined && !wired.has(input));
  return empty.length > 0 ? { ...values, ...Object.fromEntries(empty) } : values;
}

/** What happens to one step that has another version than the live one, or none. */
function planOf(
  node: UpgradableNode,
  manifest: ComponentManifestDTO,
  migrators: Readonly<Record<number, Migrator>>,
  wires: StepWires,
  decisions: Readonly<Record<string, UpgradeDecision>>,
  unstamped: 'current' | 'first' | undefined,
  { inputs: changedInputs = {}, outputs: changedOutputs = {} }: ChangedFields,
  unstampedDefaults: StepValues,
): StepPlan {
  const data = node.data ?? {};
  const inputs = new Map(manifest.inputs.map((input) => [input.name, input]));
  const stamp = versionOf(data['componentVersion']);
  const start = stamp ?? (unstamped === 'first' ? 1 : manifest.version);
  const report = reportOf(node, manifest);
  if (stamp !== null && stamp > manifest.version) return { report: { ...report, status: 'newer' } };

  const settings: Record<string, unknown> = {};
  const old: StepValues = {};
  for (const [key, value] of Object.entries(data)) {
    if (STEP_DATA_KEYS.has(key) && !inputs.has(key)) settings[key] = value;
    else old[key] = value;
  }
  const none = { inputs: new Map<string, string>(), outputs: new Map<string, string>() };
  // Also when a person says that the step is of the live version: until now it ran with these.
  const filled = stamp === null && unstamped !== 'first' ? withUnstampedDefaults(old, wires, unstampedDefaults) : old;
  if (stamp === null && unstamped === undefined) {
    const changes = changesOf(old, filled, none.inputs, []);
    return {
      report: { ...report, status: 'unstamped', changes: changes.map((change) => withoutSecret(change, inputs)), questions: misfits(filled, manifest, wires, none).map((q) => withoutSecret(q, inputs)) },
      ...(changes.length > 0 ? { moved: { data: { ...data, ...filled }, ...none, paths: [] } } : {}),
    };
  }

  const renames = none;
  let values: StepValues = { ...filled };
  const notes: MigratorNote[] = [];
  const asked = new Map<string, UpgradeQuestion>();
  const shapes = new Map<string, UpgradeQuestion>();
  let paths: MovedPath[] = [];
  /** Other steps still have the names of the saved version. */
  const readers: StepWires['readers'] = ({ from: [first, ...rest], exact: isExact }) => {
    const output = first ?? '';
    return [output, ...[...renames.outputs].flatMap(([from, to]) => (to === output ? [from] : []))]
      .flatMap((name) => wires.readers({ from: [name, ...rest], ...(isExact ? { exact: isExact } : {}) }));
  };
  for (let version = start + 1; version <= manifest.version; version++) {
    const migrate = migrators[version];
    if (!migrate) continue;
    const wired = new Map<string, { step: string; output: string }[]>();
    for (const edge of wires.into) {
      const name = renames.inputs.get(wireName(edge)) ?? wireName(edge);
      wired.set(name, [...(wired.get(name) ?? []), { step: edge.source, output: edge.sourceHandle ?? '' }]);
    }
    const before = values;
    let result;
    try {
      result = migrate({ values: before, wired, steps: wires.steps });
      if (paths.length > 0 && result.movedPaths) throw new Error('Two versions with moved paths');
    } catch {
      return { report: { ...report, status: 'failed', failedAt: version } };
    }
    values = { ...result.values };
    for (const [from, to] of Object.entries(result.renamedInputs ?? {})) {
      // Something in the new field was put there by a person.
      if (values[from] !== undefined && values[to] === undefined) values[to] = values[from];
      delete values[from];
      const question = asked.get(from);
      if (question) {
        asked.delete(from);
        asked.set(to, { ...question, input: to });
      }
    }
    addRenames(renames.inputs, result.renamedInputs);
    addRenames(renames.outputs, result.renamedOutputs);
    const inNew = ([output, ...rest]: MovedPath['from']): MovedPath['from'] => [typeof output === 'string' ? result.renamedOutputs?.[output] ?? output : '', ...rest];
    paths = paths.map((path): MovedPath => ({ ...path, from: inNew(path.from), to: inNew(path.to) })).concat(result.movedPaths ?? []);
    for (const [output, reason] of Object.entries(result.reshapedOutputs ?? {})) {
      const whole = readers({ from: [output], exact: true });
      if (whole.length > 0) shapes.set(output, { input: output, about: 'shape', reason, readers: whole });
    }
    for (const note of result.notes ?? []) {
      notes.push(note);
      if (note.kind !== 'decide') continue;
      asked.set(note.input, {
        input: note.input, about: note.about, reason: note.reason,
        ...(before[note.input] === undefined ? {} : { old: before[note.input] }),
        ...(note.proposed === undefined ? {} : { proposed: note.proposed }),
      });
    }
  }

  const isLater = (changed: Readonly<Record<string, number>>, name: string): boolean => Object.hasOwn(changed, name) && (changed[name] ?? 0) > start;
  const answer = (question: UpgradeQuestion): boolean => {
    const decision = decisions[question.input];
    if (!isAnswered(question, decision)) return false;
    if (decision && 'value' in decision) values[question.input] = decision.value;
    return true;
  };
  const open = [...asked.values(), ...shapes.values()].filter((question) => !answer(question));

  const lost: UpgradeQuestion[] = [];
  for (const [name, value] of Object.entries(values)) {
    const type = inputs.get(name)?.type;
    // Nothing reads it, and the check of a saved flow refuses it.
    if (type === undefined) {
      delete values[name];
      const question: UpgradeQuestion = {
        input: name, about: 'gone', old: value,
        reason: `The step has no field "${name}" any more, and something is saved there. Set the step up in the new way, or accept that this value goes.`,
      };
      if (!isEmpty(value) && isLater(changedInputs, name) && !isAnswered(question, decisions[name])) lost.push(question);
    }
    // Nothing is chosen. Only a field for any JSON can hold null.
    else if (value === null && type !== InputTypeENUM.DATA) delete values[name];
  }

  /** Did the move bring it? A name that is in no version is a fault of the step. */
  const isOurs = ({ input, about }: UpgradeQuestion): boolean => {
    const [changed, renamed] = about === 'output' ? [changedOutputs, renames.outputs] : [changedInputs, renames.inputs];
    const names = [input, ...[...renamed].flatMap(([from, to]) => (to === input ? [from] : []))];
    return names.some((name) => isLater(changed, name)) || (about === 'value' && !names.some((name) => same(old[name], values[input])));
  };
  const isOpen = new Set(open.flatMap((question) => (question.about === 'shape' ? [] : [question.input])));
  // An output can have the name of an input. Nobody answers for an output that is gone.
  const isAsked = (question: UpgradeQuestion): boolean => question.about !== 'output' && isOpen.has(question.input);
  for (const question of misfits(values, manifest, wires, renames)) if (!isAsked(question)) answer(question);
  const unfit = misfits(values, manifest, wires, renames).filter((question) => {
    const decision = decisions[question.input];
    return !isAsked(question) && !(question.about === 'missing' && decision && 'keep' in decision);
  });
  const left = [...lost, ...unfit.filter(isOurs)];
  const faults = unfit.filter((question) => !isOurs(question));

  const changes = changesOf(old, values, renames.inputs, notes).filter((change) => !isOpen.has(change.to ?? change.input));
  report.changes = changes.map((change) => withoutSecret(change, inputs));
  report.questions = [...open, ...left].map((question) => withoutSecret(question, inputs));
  if (open.length > 0) return { report: { ...report, status: 'decide' } };
  if (left.length > 0) return { report: { ...report, status: 'review' } };

  report.faults = faults.map((question) => withoutSecret(question, inputs));

  report.paths = paths.map((path) => ({ ...path, references: [] }));
  report.outputs = [...renames.outputs].map(([from, to]) => ({ from, to, wires: 0, references: [] }));
  const samples = settings[VERTEX_SAMPLE_OUTPUTS_KEY];
  if (Array.isArray(samples) && (renames.outputs.size > 0 || paths.length > 0)) {
    settings[VERTEX_SAMPLE_OUTPUTS_KEY] = samples.map((sample: unknown) => {
      const { outputName, data: value } = (sample ?? {}) as { outputName?: unknown; data?: unknown };
      if (typeof outputName !== 'string') return sample;
      const name = renames.outputs.get(outputName) ?? outputName;
      const moved = withMovedValues({ [name]: value }, paths)[name];
      return name === outputName && moved === value ? sample : { ...(sample as object), outputName: name, ...(moved === undefined ? {} : { data: moved }) };
    });
  }
  return { report, moved: { data: { ...settings, ...values, componentId: manifest.componentId, componentVersion: manifest.version }, ...renames, paths } };
}

export function planStep(...args: Parameters<typeof planOf>): StepPlan {
  try {
    return planOf(...args);
  } catch {
    // A value with thousands of lists inside of each other is too deep for the stack, each time.
    const [node, manifest] = args;
    return { report: { ...reportOf(node, manifest), status: 'failed' } };
  }
}
