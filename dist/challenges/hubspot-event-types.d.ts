/**
 * The name of an event as the canvas has it. A generic subscription sends `object.creation`
 * with the type of the object, where a classic one sends `contact.creation`. An object
 * without classic events keeps the name that HubSpot sent.
 * https://developers.hubspot.com/docs/apps/legacy-apps/public-apps/create-generic-webhook-subscriptions
 */
export declare function hubspotEventType(event: unknown): string;
