/**
 * The events of ADP by the names on the canvas. The codes are those of the event notifications in
 * https://github.com/adpllc/marketplace-sample-payloads. Without imports, for `_eventFilters.ts`.
 */
export declare const EVENT_TYPE_MAP: Record<string, string[]>;
export declare function friendlyNameForAdpId(adpEventId: string): string | null;
export declare function firstEvent(payload: unknown): Record<string, unknown>;
export declare function extractEventId(payload: unknown): string;
/** The name on the canvas of an event, or null for one that the canvas does not offer. */
export declare function adpEventName(payload: unknown): string | null;
