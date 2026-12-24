import { type PathStep } from '../../template-expressions/grammar.js';
/** One step below `$`. The index has at most 6 digits, see field-mapping.dto.ts. */
export declare const DATA_PATH_SEGMENT: string;
/** The steps of a path. Throws an error that says what cannot be read. */
export declare function parseDataPath(path: string): PathStep[];
/** The path of the steps, or null when one of the names has none. */
export declare function formatDataPath(steps: readonly PathStep[]): string | null;
