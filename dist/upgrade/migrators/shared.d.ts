import type { Migrator, MigratorStep, StepValues } from '../types.js';
/** A field that held a number holds a text with a decimal number now. The size stays the same. */
export declare function numbersToText(values: Readonly<StepValues>, names: readonly string[]): StepValues;
/** Was nothing chosen, by hand or by a wire? Then the step had the default of its version. */
export declare const isLeftEmpty: (values: Readonly<StepValues>, wired: MigratorStep['wired'], name: string) => boolean;
/** The default is another one now. A step that left the field empty goes on with the one of its version. */
export declare const keepDefault: (input: string, value: unknown, text: string) => Migrator;
/**
 * For some days the editor wrote one `eventType` instead of the list `eventTypes`. Without this,
 * the trigger would lose its filter and start the flow for every event.
 */
export declare function oneEventTypeToList(values: Readonly<StepValues>): StepValues;
/** These fields did nothing for the result, so their values can go. */
export declare const without: (...names: string[]) => Migrator;
/**
 * The list has a cursor in place of page numbers or an offset. The value of the first page says nothing
 * and goes; another one stays, and is asked about because its field is gone.
 */
export declare const withoutFirstPage: (name: string, first: 0 | 1) => Migrator;
