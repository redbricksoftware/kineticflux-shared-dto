import { asRecord, str } from '../shared/utils/objectAccess.js';

/**
 * Object types with event names of their own, by `objectTypeId`.
 * https://developers.hubspot.com/docs/api-reference/latest/crm/understanding-the-crm#object-type-ids
 */
const OBJECT_NAMES: ReadonlyMap<string, string> = new Map([
  ['0-1', 'contact'],
  ['0-2', 'company'],
  ['0-3', 'deal'],
  ['0-5', 'ticket'],
  ['0-7', 'product'],
  ['0-8', 'line_item'],
]);

/**
 * The name of an event as the canvas has it. A generic subscription sends `object.creation`
 * with the type of the object, where a classic one sends `contact.creation`. An object
 * without classic events keeps the name that HubSpot sent.
 * https://developers.hubspot.com/docs/apps/legacy-apps/public-apps/create-generic-webhook-subscriptions
 */
export function hubspotEventType(event: unknown): string {
  const record = asRecord(event);
  const type = str(record['subscriptionType']);
  const object = OBJECT_NAMES.get(str(record['objectTypeId']));
  return object !== undefined && type.startsWith('object.') ? `${object}${type.slice('object'.length)}` : type;
}
