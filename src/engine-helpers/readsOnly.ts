import type { ComponentManifestDTO, ReadsOnlyDTO } from '../components/component.dto.js';
import { repeatSafetyOfHttpMethod, repeatSafetyOfSql, type RepeatSafety, type RepeatSafetyDeclaration } from './repeatSafetyPure.js';

/** For a step whose input `method` is the HTTP method of its request. GET is what an input that is not set stands for. */
export const READS_BY_METHOD: ReadsOnlyDTO = {
  input: 'method',
  oneOf: ['GET', 'HEAD', 'OPTIONS', 'TRACE'].filter((method) => repeatSafetyOfHttpMethod(method) === 'read-only'),
  default: 'GET',
};

/** An expression: what it stands for is known in the run only. */
const isOpen = (value: unknown): boolean => typeof value === 'string' && value.includes('{{');

/** Makes a GET write by its name alone: Rails, Laravel, Symfony and OData take the real method from it. */
const NAMES_A_METHOD = /^_method$|\b(?:http|rest)[-_]method\b|\bmethod[-_]override\b|\bx-method\b/i;
/** Does so by its value: the Graph API of Meta has `method=delete`, but `method=flickr.photos.search` reads. */
const IS_A_METHOD = /^(?:http_?)?method$/i;
const WRITES = /^\s*(?:post|put|patch|delete|merge)\s*$/i;
/** Their GET calls a function by its name, which may send something. */
const CALLS_BY_GET = /\bslack\.com\.?(?::\d+)?\/+api\/|\bapi\.telegram\.org\b/i;

/**
 * Without what is in the expressions, which has characters of its own. Not with a pattern: that would look
 * for the end of each `{{` in the whole text, and svc does this while it serves others.
 */
function masked(text: string): string {
  let out = '';
  for (let at = 0; ; ) {
    const open = text.indexOf('{{', at);
    const end = open < 0 ? -1 : text.indexOf('}}', open + 2);
    if (end < 0) return out + text.slice(at);
    out += `${text.slice(at, open)}{{}}`;
    at = end + 2;
  }
}

/** A name in the query of an address, or the whole query, comes from a template. The name holds no `?`, so that a long text is read once. */
const hasOpenQuery = (value: unknown): boolean => typeof value === 'string' && /^[^#]*[?&][^=&#?\s]*\{\{\}\}/.test(masked(value));

function parsed(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

/** Encoded once or more often. */
function decoded(text: string): string {
  let now = text;
  for (let i = 0, before = ''; i < 5 && now !== before; i++) {
    before = now;
    now = now.replace(/%([2-7][0-9a-f])/gi, (_, code: string) => String.fromCharCode(parseInt(code, 16)));
  }
  return now;
}

const JSON_TEXT = /^\s*[{[](?!\{)/;

/** The names and values in headers or a query, in each of the forms in which a step can have them, and in the query of an address. */
function pairsIn(value: unknown): Array<[name: string, value: unknown]> {
  if (typeof value === 'string') {
    const json = JSON_TEXT.test(value) ? (parsed(value) ?? parsed(masked(value))) : undefined;
    if (json !== undefined) return pairsIn(json);
    const sent = !isOpen(value) && URL.canParse(value) ? value.replace(/#.*/s, '') : value;
    return decoded(sent).split(/[?&#]/).filter((part) => part.includes('=')).map((part) => [part.slice(0, part.indexOf('=')).trim(), part.slice(part.indexOf('=') + 1)]);
  }
  if (Array.isArray(value)) return value.flatMap(pairsIn);
  if (typeof value !== 'object' || value === null) return [];
  const { key, name = key, value: its } = value as Record<string, unknown>;
  const own = Object.entries(value).map(([one, other]): [string, unknown] => [decoded(one).trim(), other]);
  // A row with a name and a value, or a query that has parameters with these names.
  return typeof name === 'string' && 'value' in value ? [[decoded(name).trim(), its], ...own] : own;
}

/** As the request will have it: without `..`, a port, or a second slash. An address with an open host stays as it is. */
function plainAddress(value: unknown): string {
  if (typeof value !== 'string') return '';
  const url = URL.canParse(value) ? new URL(value) : undefined;
  return decoded(url ? `${url.hostname}${url.pathname}` : value);
}

/** Where the server gets the address, the query and the headers from. A GET has no body, and a description is not sent. */
const IN_REQUEST = /^(?:url|path|custom_path|endpoint|resource_id|apiHost|dataPlaneHost)$|headers$|^query_?params$/i;

function mayWriteWithGet(inputs: Record<string, unknown>): boolean {
  return Object.entries(inputs).some(([input, value]) => {
    if (!IN_REQUEST.test(input)) return false;
    // The headers or the query come from another step or a template, as a whole or a name in them: then any name may be there.
    const holdsNames = /headers$|^query_?params$/i.test(input);
    if (holdsNames && (value === null || (typeof value === 'string' && /^\s*\{\{/.test(value)))) return true;
    if (holdsNames && typeof value === 'string' && isOpen(value) && JSON_TEXT.test(value) && parsed(masked(value)) === undefined) return true;
    if (hasOpenQuery(value)) return true;
    if (CALLS_BY_GET.test(plainAddress(value))) return true;
    return pairsIn(value).some(([name, its]) => (NAMES_A_METHOD.test(name) && !(typeof its === 'string' && its.trim() === '')) || (holdsNames && isOpen(name)) || (IS_A_METHOD.test(name) && (its === null || isOpen(its) || (typeof its === 'string' && WRITES.test(its)))));
  });
}

/**
 * Whether a step with these inputs changes nothing outside the run, by what its manifest says (svc-016-05).
 * An input that comes from another step is given as null, and one that is not set as undefined. Whatever is
 * not known counts as a change.
 */
export function stepReadsOnly(
  manifest: Pick<ComponentManifestDTO, 'readsOnly'> | undefined,
  inputs: Record<string, unknown>,
  manifestOf: (componentId: string) => Pick<ComponentManifestDTO, 'readsOnly'> | undefined,
): boolean {
  const rule = manifest?.readsOnly;
  if (rule === undefined || rule === true) return rule === true;
  const value = inputs[rule.input];
  if (isOpen(value)) return false;
  if (rule.input === 'method' && mayWriteWithGet(inputs)) return false;
  if ('oneOf' in rule) return rule.oneOf.includes((value ?? (value === undefined ? rule.default : undefined)) as string);
  if ('sql' in rule) return repeatSafetyOfSql(value) === 'read-only';
  const vendor = inputs[rule.actionsOf];
  // An agent chooses the inputs of these, so only an action that always reads counts.
  return (
    Array.isArray(value) && typeof vendor === 'string' &&
    value.every((action) => manifestOf(`${vendor}.${(action as { componentName?: string } | null)?.componentName}`)?.readsOnly === true)
  );
}

/** To give an agent its tools changes nothing, whatever the tools do. */
const givesTools = (manifest: Pick<ComponentManifestDTO, 'outputs'>): boolean =>
  manifest.outputs.some((output) => 'handleType' in output && output.handleType === 'Tool[]');

/**
 * Whether a step that is about to run changes something outside the run, for its charge (svc-986-03, D96).
 * `safety` says only whether a repeat is harmless: a file that stays in the run counts there as a write,
 * and a GET that calls a function of Slack as a read. The inputs are final, so one without a value is not set.
 */
export function stepWrites(
  manifest: Pick<ComponentManifestDTO, 'readsOnly' | 'outputs'> | undefined,
  safety: RepeatSafety,
  inputs: unknown,
): boolean {
  const rule = manifest?.readsOnly;
  if (rule === true) return false;
  if (safety !== 'read-only') return true;
  // Of a statement `safety` says the same.
  if (manifest === undefined || rule === undefined || 'sql' in rule || givesTools(manifest)) return false;
  try {
    const given = Object.fromEntries(Object.entries(inputs ?? {}).filter(([, value]) => value !== undefined && value !== null));
    return !stepReadsOnly(manifest, given, () => undefined);
  } catch {
    return true;
  }
}

/**
 * For svc, which has the manifests and not the classes: whether a step whose saved output lacks a secret
 * part may run again to make it (`savedOutputsToMakeAgain`). For such steps the answer is that of the class.
 */
export function mayMakeAgain(
  manifest: Pick<ComponentManifestDTO, 'readsOnly' | 'outputs'>,
  manifestOf: (componentId: string) => Pick<ComponentManifestDTO, 'readsOnly'> | undefined,
): RepeatSafetyDeclaration {
  if (givesTools(manifest)) return 'read-only';
  return (inputs) => (stepReadsOnly(manifest, inputs, manifestOf) ? 'read-only' : 'unsafe');
}
