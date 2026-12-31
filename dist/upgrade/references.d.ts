import type { ComponentManifestDTO } from '../components/component.dto.js';
import type { MovedPath } from './types.js';
/** What a step gives has new places: outputs by old name, then paths, whose outputs have the new names. */
export interface OutputMoves {
    readonly outputs: ReadonlyMap<string, string>;
    readonly paths: readonly MovedPath[];
}
export type MovesByStep = ReadonlyMap<string, OutputMoves>;
/** Does `path` begin with `from`, or is it the same with `isExact`? */
export declare const isWithin: (path: readonly (string | null)[], { from, exact: isExact }: Pick<MovedPath, 'from' | 'exact'>) => boolean;
/** The data of a step with the new places of what it reads; the same object when it reads nothing that moved. */
export declare function withMovedReferences(data: Record<string, unknown>, manifest: ComponentManifestDTO, moves: MovesByStep, found: (step: string, what: string | MovedPath, input: string) => void): Record<string, unknown>;
/** What a step reads of other steps in its fields, with the path of each: `['output', 'field']`. */
export declare function referencesIn(data: Record<string, unknown>, manifest: ComponentManifestDTO): {
    step: string;
    input: string;
    path: (string | null)[];
}[];
