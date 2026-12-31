import type { ComponentManifestDTO } from '../components/component.dto.js';
import type { ChangedFields } from './changedFields.js';
import type { Migrator, MovedPath, Reader, StepUpgrade, StepValues, UpgradableEdge, UpgradableNode, UpgradeDecision } from './types.js';
export interface StepWires {
    readonly into: readonly UpgradableEdge[];
    readonly from: readonly UpgradableEdge[];
    /** The ids of all steps. */
    readonly steps: ReadonlySet<string>;
    /** The fields of other steps that read something of this one, with the path. */
    readonly references: readonly {
        reader: Reader;
        path: readonly (string | null)[];
    }[];
    /** Who reads this place in what the step gives, by a wire or in a field. */
    readonly readers: (place: Pick<MovedPath, 'from' | 'exact'>) => Reader[];
}
export interface StepPlan {
    report: StepUpgrade;
    /** With the status `upgraded`, and with `unstamped` when a default was filled in. */
    moved?: {
        data: Record<string, unknown>;
        inputs: ReadonlyMap<string, string>;
        outputs: ReadonlyMap<string, string>;
        paths: readonly MovedPath[];
    };
}
/** A version is a whole number of at least 1. Anything else says nothing about how old a step is. */
export declare const versionOf: (stamp: unknown) => number | null;
/** Old outputs, by name, with the values at their new places. */
export declare function withMovedValues(outputs: Record<string, unknown>, paths: readonly MovedPath[]): Record<string, unknown>;
/** What happens to one step that has another version than the live one, or none. */
declare function planOf(node: UpgradableNode, manifest: ComponentManifestDTO, migrators: Readonly<Record<number, Migrator>>, wires: StepWires, decisions: Readonly<Record<string, UpgradeDecision>>, unstamped: 'current' | 'first' | undefined, { inputs: changedInputs, outputs: changedOutputs }: ChangedFields, unstampedDefaults: StepValues): StepPlan;
export declare function planStep(...args: Parameters<typeof planOf>): StepPlan;
export {};
