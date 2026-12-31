import type { EventFilterArgs } from './triggerEventFilter.js';
/** Is the event one of the selected types? No selection means all of them. */
export declare function stripeAcceptsEvent({ settings, raw }: EventFilterArgs): boolean;
