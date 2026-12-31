/**
 * Which triggers accept only some events, and how each vendor names its events
 * (`static acceptsEvent`). svc loads this file through `@kineticflux/runner/challenges`,
 * so it imports nothing but files as light as itself.
 */
import type { EventFilter, EventNames } from './triggerEventFilter.js';
export declare const calendlyAcceptsEvent: EventFilter;
export declare const clickupAcceptsEvent: EventFilter;
export declare const intercomAcceptsEvent: EventFilter;
export declare const notionAcceptsEvent: EventFilter;
export declare const shopifyAcceptsEvent: EventFilter;
export declare const mondayAcceptsEvent: EventFilter;
export declare const hubspotAcceptsEvent: EventFilter;
export declare const whatsappAcceptsEvent: EventFilter;
export declare const gitlabAcceptsEvent: EventFilter;
/** Zoom's check of the address passes always, so that the author can see it. */
export declare const zoomAcceptsEvent: EventFilter;
export declare const adpAcceptsEvent: EventFilter;
/** By `componentId`: what the filter of the trigger looks at. */
export declare const EVENT_NAMES: ReadonlyMap<string, EventNames>;
