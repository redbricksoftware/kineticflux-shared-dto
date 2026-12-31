/**
 * Which triggers accept only some events, and how each vendor names its events
 * (`static acceptsEvent`). svc loads this file through `@kineticflux/runner/challenges`,
 * so it imports nothing but files as light as itself.
 */
import type { EventFilter, EventFilterArgs, EventNames } from './triggerEventFilter.js';
import { adpEventName, extractEventId } from './adp-event-types.js';
import { gitlabEventKinds } from './gitlab-event-kinds.js';
import { hubspotEventType } from './hubspot-event-types.js';
import { isMondayStatusChange, MONDAY_STATUS_CHANGED } from './monday-event-types.js';
import { asArray, asRecord, str } from '../shared/utils/objectAccess.js';

/**
 * Accepts an event if one of its names is selected. No selection means all of them.
 */
function whenSelected(namesOf: EventNames, input = 'eventTypes'): EventFilter {
  return (event) => {
    const selected = event.settings[input];
    if (!Array.isArray(selected) || selected.length === 0) return true;
    return namesOf(event).some((name) => selected.includes(name));
  };
}

const field = (name: string): EventNames => ({ raw }: Pick<EventFilterArgs, 'raw'>) => [str(asRecord(raw)[name])];

const nameInEvent = field('event');
const nameInTopic = field('topic');
const nameInType = field('type');

/** The body of a Shopify event does not say what it is. */
const shopifyEventNames: EventNames = ({ headers }) => [str(headers['x-shopify-topic'])];

const mondayEventNames: EventNames = ({ raw }) => [
  str(asRecord(asRecord(raw)['event'])['type']),
  ...(isMondayStatusChange(raw) ? [MONDAY_STATUS_CHANGED] : []),
];

const hubspotEventNames: EventNames = ({ raw }) =>
  (Array.isArray(raw) ? asArray(raw) : [raw]).map(hubspotEventType);

const whatsappEventNames: EventNames = ({ raw }) =>
  asArray(asRecord(raw)['entry'])
    .flatMap((entry) => asArray(asRecord(entry)['changes']))
    .flatMap((change) => {
      const value = asRecord(asRecord(change)['value']);
      return [
        ...asArray(value['messages']).map((message) => `message.${str(asRecord(message)['type'])}`),
        ...asArray(value['statuses']).map((status) => `status.${str(asRecord(status)['status'])}`),
      ];
    });

export const calendlyAcceptsEvent = whenSelected(nameInEvent);
export const clickupAcceptsEvent = whenSelected(nameInEvent);
export const intercomAcceptsEvent = whenSelected(nameInTopic);
export const notionAcceptsEvent = whenSelected(nameInType);
export const shopifyAcceptsEvent = whenSelected(shopifyEventNames);
export const mondayAcceptsEvent = whenSelected(mondayEventNames);
export const hubspotAcceptsEvent = whenSelected(hubspotEventNames);
export const whatsappAcceptsEvent = whenSelected(whatsappEventNames);

export const gitlabAcceptsEvent: EventFilter = ({ settings, raw }) => {
  const selected = settings['eventTypes'];
  return !Array.isArray(selected) || selected.length === 0 || gitlabEventKinds(selected).includes(str(asRecord(raw)['object_kind']));
};

const zoomSelected = whenSelected(nameInEvent);
/** Zoom's check of the address passes always, so that the author can see it. */
export const zoomAcceptsEvent: EventFilter = (event) => asRecord(event.raw)['event'] === 'endpoint.url_validation' || zoomSelected(event);

/** An event that the canvas does not offer has only the name of ADP. */
const adpEventNames: EventNames = ({ raw }) => [adpEventName(raw) ?? extractEventId(raw)];
export const adpAcceptsEvent = whenSelected(adpEventNames, 'event_types');

/** By `componentId`: what the filter of the trigger looks at. */
export const EVENT_NAMES: ReadonlyMap<string, EventNames> = new Map<string, EventNames>([
  ['adp.adp_trigger', adpEventNames],
  ['calendly.calendly_events_trigger', nameInEvent],
  ['clickup.clickup_events_trigger', nameInEvent],
  ['gitlab.gitlab_webhook_trigger', field('object_kind')],
  ['hubspot.hubspot_events_trigger', hubspotEventNames],
  ['intercom.intercom_events_trigger', nameInTopic],
  ['monday.monday_webhook_trigger', mondayEventNames],
  ['notion.notion_webhook_trigger', nameInType],
  ['shopify.shopify_events_trigger', shopifyEventNames],
  ['stripe.stripe_events_trigger', nameInType],
  ['whatsapp.whatsapp_messages_trigger', whatsappEventNames],
  ['zoom.zoom_events_trigger', nameInEvent],
]);
