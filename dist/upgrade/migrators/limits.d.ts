import type { Migrator } from '../types.js';
/** The highest value is lower now, or there is one now. */
export declare const askAbove: (input: string, max: number, reason: string) => Migrator;
/** The old number did nothing, or the step never worked: the highest one gives the same or more. */
export declare const lowerTo: (input: string, max: number, text: string) => Migrator;
export declare const askLongList: (input: string, max: number, reason: string) => Migrator;
/** One after the other. The names of the fields stay the same in all of them. */
export declare const inOrder: (...migrators: Migrator[]) => Migrator;
export declare const apiPoller7: Migrator;
export declare const listOnedrive2: Migrator;
export declare const listItem3: Migrator;
export declare const insertRows2: Migrator;
export declare const snowflakeQuery3: Migrator;
/** With a template the old version sent these names for a recipient without a role. */
export declare const sendEnvelope2: Migrator;
export declare const deleteVectors2: Migrator;
export declare const updateRecord2: Migrator;
export declare const textToSpeech3: Migrator;
