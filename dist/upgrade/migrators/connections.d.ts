import type { Migrator, StepValues } from '../types.js';
/**
 * A key, a password or an address in the step itself moved into a connection. The old field goes; a step
 * without a connection is asked for one. A step that has one was updated by hand.
 */
export declare const intoConnection: (oldFields: readonly string[], connectionOf: (values: Readonly<StepValues>) => string | undefined) => Migrator;
/** The connection of the chosen provider; undefined for one that needs none. */
export declare const byProvider: (field: string, first: string, connections: Readonly<Record<string, string>>) => (values: Readonly<StepValues>) => string | undefined;
