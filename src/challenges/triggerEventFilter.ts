/**
 * A trigger can say whether it accepts an event, before a run does any work.
 *
 * A Trigger may declare `static acceptsEvent`. svc calls it before it starts a run,
 * through `eventFilterFor` in `@kineticflux/runner/challenges`, and the engine calls
 * it before the first step. On `false` no step runs, and the run ends as skipped.
 *
 * The function must be pure and must not throw on any input: an event comes from
 * outside. One that throws counts as an accepted event. Keep it in a file that
 * imports no package, such as `connectors/_eventFilters.ts`: the challenges entry stays light.
 */
export interface EventFilterArgs {
  /** The settings of the trigger: what the author chose on the canvas, with defaults. */
  settings: Readonly<Record<string, unknown>>;
  /** The event as the vendor sent it, parsed. */
  raw: unknown;
  /** Those of its headers that say what the event is: the result of `filterHeaders`. */
  headers: Readonly<Record<string, unknown>>;
}

export type EventFilter = (args: EventFilterArgs) => boolean;

/** What an event is, in the words of the canvas. More than one when a vendor sends several events together. */
export type EventNames = (args: Pick<EventFilterArgs, 'raw' | 'headers'>) => string[];

/** Headers that say what an event is. Add the one that a new filter needs, never one that proves who sent it. */
const FILTER_HEADERS: ReadonlySet<string> = new Set(['content-type', 'x-github-event', 'x-shopify-topic']);

/**
 * The headers that a filter may see, with names in lower case. A list of what is allowed,
 * as nobody knows the names of all cookies, keys and signatures. svc uses it as well.
 */
export function filterHeaders(headers: unknown): Record<string, unknown> {
  if (typeof headers !== 'object' || headers === null) return {};
  return Object.fromEntries(Object.entries(headers).map(([name, value]) => [name.toLowerCase(), value] as const).filter(([name]) => FILTER_HEADERS.has(name)));
}
