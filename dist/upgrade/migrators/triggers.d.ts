import type { Migrator } from '../types.js';
export declare const eventTypeToList: Migrator;
export declare const githubEvents3: Migrator;
export declare const slackEvents3: Migrator;
/** A name that nobody knows stays: the check of the values against the live component names it. */
export declare const zendeskEvents3: Migrator;
/** Before version 4 a trigger without a selection ignored every event. Nobody can want that, but it may be there unnoticed. */
export declare const adpTrigger4: Migrator;
