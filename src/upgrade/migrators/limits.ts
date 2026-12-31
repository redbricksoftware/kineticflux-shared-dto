/** What an older version took and the live one refuses: asked before the first step, not found out by the step. (D137) */
import { MAX_STEP_WAIT_MS } from '../helpers/stepWait.js';
import { selectsPoints } from '../helpers/qdrantFilterGuard.js';
import { findFileTransferStatement } from '../helpers/snowflakeFileTransferGuard.js';
import type { Migrator, MigratorNote, StepValues } from '../types.js';

/** A wire brings its value only in the run, and so does a variable. */
const numberIn = (values: Readonly<StepValues>, wired: ReadonlyMap<string, unknown>, name: string): number | undefined => {
  const value = values[name];
  const isSaved = !wired.has(name) && (typeof value === 'number' || (typeof value === 'string' && value.trim() !== ''));
  return isSaved && Number.isFinite(Number(value)) ? Number(value) : undefined;
};

type Refusal = Pick<Extract<MigratorNote, { kind: 'decide' }>, 'reason' | 'proposed'>;

/** Asks about the saved value of a field that the new version refuses. */
const refused = (input: string, find: (values: Readonly<StepValues>, wired: ReadonlyMap<string, unknown>) => Refusal | undefined): Migrator => ({ values, wired }) => {
  const refusal = wired.has(input) ? undefined : find(values, wired);
  return { values: { ...values }, notes: refusal ? [{ kind: 'decide', input, about: 'value', ...refusal }] : [] };
};

/** The highest value is lower now, or there is one now. */
export const askAbove = (input: string, max: number, reason: string): Migrator =>
  refused(input, (values, wired) => ((numberIn(values, wired, input) ?? 0) > max ? { reason, proposed: max } : undefined));

/** The old number did nothing, or the step never worked: the highest one gives the same or more. */
export const lowerTo = (input: string, max: number, text: string): Migrator => ({ values, wired }) =>
  ((numberIn(values, wired, input) ?? 0) > max ? { values: { ...values, [input]: max }, notes: [{ kind: 'changed', input, text }] } : { values: { ...values } });

export const askLongList = (input: string, max: number, reason: string): Migrator =>
  refused(input, (values) => (Array.isArray(values[input]) && values[input].length > max ? { reason } : undefined));

/** One after the other. The names of the fields stay the same in all of them. */
export const inOrder = (...migrators: Migrator[]): Migrator => (step) => {
  let values: StepValues = { ...step.values };
  const notes: MigratorNote[] = [];
  for (const migrate of migrators) {
    const result = migrate({ ...step, values });
    values = result.values;
    notes.push(...(result.notes ?? []));
  }
  return { values, notes };
};

/** The defaults of the poller. */
const POLL_EVERY_MS = 5_000;
const POLLS = 12;
export const apiPoller7: Migrator = refused('maxAttempts', (values, wired) => {
  if (wired.has('intervalMs')) return undefined;
  const interval = numberIn(values, wired, 'intervalMs') ?? POLL_EVERY_MS;
  const most = Math.floor(MAX_STEP_WAIT_MS / interval) + 1;
  return (numberIn(values, wired, 'maxAttempts') ?? POLLS) > most
    ? { reason: 'Polling can take 15 minutes at most now. Choose fewer attempts or a shorter interval, or start a flow on a schedule instead.', proposed: most }
    : undefined;
});

export const listOnedrive2: Migrator = refused('top', (values, wired) =>
  ((numberIn(values, wired, 'top') ?? 1) < 1 ? { reason: 'The number of items has to be at least 1 now. Leave the field empty for the number that Microsoft gives.' } : undefined));

export const listItem3: Migrator = refused('fields', ({ fields }) =>
  (fields === null ? { reason: 'Fields was null, which created an item without any value. That is an empty object now.', proposed: {} } : undefined));

export const insertRows2: Migrator = refused('rows', ({ rows }) =>
  (Array.isArray(rows) && rows.length === 0 ? { reason: 'The step needs at least one row now, and the saved list is empty.' } : undefined));

export const snowflakeQuery3: Migrator = refused('query', ({ query }) => {
  const keyword = typeof query === 'string' ? findFileTransferStatement(query) : null;
  return keyword ? { reason: `The step no longer runs ${keyword}, which moves files to or from the machine that runs the flow. Use the step Copy Into with a stage or a cloud storage.` } : undefined;
});

/** With a template the old version sent these names for a recipient without a role. */
export const sendEnvelope2: Migrator = refused('recipients', ({ templateId, recipients }, wired) => {
  if (!wired.has('templateId') && (typeof templateId !== 'string' || templateId === '')) return undefined;
  if (!Array.isArray(recipients) || !recipients.every((one): one is Record<string, unknown> => one !== null && typeof one === 'object')) return undefined;
  const textOf = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');
  const hasRole = ({ roleName, recipientId }: Record<string, unknown>): boolean => textOf(roleName) !== '' || !/^\d*$/.test(textOf(recipientId));
  if (recipients.every(hasRole)) return undefined;
  return {
    reason: 'With a template, each recipient needs the name of its role in the template now, as roleName. The step used the names that are proposed here: check that the roles of the template have them.',
    proposed: recipients.map((one, i) => (hasRole(one) ? one : { ...one, roleName: textOf(one['recipientId']) || `signer${i + 1}` })),
  };
});

export const deleteVectors2: Migrator = refused('filter', ({ filter, ids }, wired) => {
  const isSaved = filter !== null && typeof filter === 'object';
  return isSaved && !wired.has('ids') && !(Array.isArray(ids) && ids.length > 0) && !selectsPoints(filter)
    ? { reason: 'A filter without a condition selects every point of the collection. The step refuses it now.' }
    : undefined;
});

/** Quickbase's number for the field Record ID#. */
const RECORD_ID = '3';
export const updateRecord2: Migrator = refused('recordData', ({ recordData }) => {
  let data: unknown;
  try {
    data = JSON.parse(String(recordData));
  } catch {
    // A variable brings it, or it is no JSON, which the step never took.
    return undefined;
  }
  const hasId = (record: unknown): boolean => {
    const id = (record as Record<string, { value?: unknown } | null> | null)?.[RECORD_ID]?.value;
    return typeof id === 'number' || (typeof id === 'string' && id.trim() !== '');
  };
  return [data].flat().every(hasId) ? undefined : { reason: 'A record without its record ID (field 3) created a new record. The step refuses it now: give the ID, or use the step Add Record.' };
});

export const textToSpeech3: Migrator = refused('format', ({ provider, format }) =>
  (provider === 'elevenlabs' && format === 'flac' ? { reason: 'ElevenLabs has no FLAC. The step created MP3 before, whatever was chosen.', proposed: 'mp3' } : undefined));
