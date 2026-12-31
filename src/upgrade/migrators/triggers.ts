import type { Migrator, MigratorResult, MovedPath } from '../types.js';
import { FORMER_EVENT_TYPES } from '../helpers/zendeskEventTypes.js';
import { oneEventTypeToList } from './shared.js';

export const eventTypeToList: Migrator = ({ values }) => ({ values: oneEventTypeToList(values) });

/**
 * The payload was one level too deep: Raw Payload held the outputs of the trigger, and the payload of
 * the vendor in a second `raw`. `outputs` are the names beside it.
 */
function payloadOneLevelUp(vendor: string, outputs: readonly string[]): Pick<MigratorResult, 'movedPaths' | 'reshapedOutputs'> {
  return {
    movedPaths: [
      { from: ['raw', 'raw'], to: ['raw'] },
      // Only the value itself: `raw.repository.full_name` was nothing before, and is right now.
      ...outputs.map((name): MovedPath => ({ from: ['raw', name], to: [name], exact: true })),
    ],
    reshapedOutputs: {
      raw: `Raw Payload is the payload of ${vendor} itself now. Before, it held the outputs of this step, with the payload in a second "raw". Check what the steps that read all of it do with it.`,
    },
  };
}

export const githubEvents3: Migrator = ({ values }) => ({ values: { ...values }, ...payloadOneLevelUp('GitHub', ['eventType', 'action', 'repository', 'sender']) });

export const slackEvents3: Migrator = ({ values }) => ({ values: { ...values }, ...payloadOneLevelUp('Slack', ['event', 'teamId']) });

/** A name that nobody knows stays: the check of the values against the live component names it. */
export const zendeskEvents3: Migrator = ({ values }) => ({
  values: Array.isArray(values.eventTypes)
    ? { ...values, eventTypes: [...new Set(values.eventTypes.flatMap((type: unknown): unknown[] => [...((typeof type === 'string' && Object.hasOwn(FORMER_EVENT_TYPES, type) ? FORMER_EVENT_TYPES[type] : undefined) ?? [type])]))] }
    : { ...values },
  ...payloadOneLevelUp('Zendesk', ['eventType', 'eventId', 'subject', 'ticketId', 'occurredAt']),
});

/** Before version 4 a trigger without a selection ignored every event. Nobody can want that, but it may be there unnoticed. */
export const adpTrigger4: Migrator = ({ values }) => ({
  values: { ...values },
  notes: Array.isArray(values.event_types) && values.event_types.length > 0
    ? []
    : [{
        kind: 'decide', input: 'event_types', about: 'value',
        reason: 'With nothing selected, this trigger ignored every event. Now it would start the flow for every event. Select the types that you need, or accept every event.',
      }],
});
