import type { ComponentManifestDTO } from '../components/component.dto.js';
import { type ChangedFields } from './changedFields.js';
import type { GraphUpgrade, MigratorRegistry, StepUpgrade, UnstampedDefaults, UpgradableGraph, UpgradeOptions } from './types.js';
/**
 * Moves the steps of a saved graph to the live versions of their components: values, wires, and the
 * references in other steps. Used before each run and for the preview in the editor, so both give the
 * same. It never changes `graph`, and gives the same object back when nothing is to be done. A step
 * that cannot be moved without a person stays exactly as it was, but for UNSTAMPED_DEFAULTS. (D122)
 */
export declare function upgradeGraph<G extends UpgradableGraph>(graph: G, manifests: ReadonlyMap<string, ComponentManifestDTO>, options?: UpgradeOptions, 
/** Only tests pass their own. */
migrators?: MigratorRegistry, changed?: Readonly<Record<string, ChangedFields>>, unstampedDefaults?: UnstampedDefaults): GraphUpgrade<G>;
/** A run of this step must not begin, and a flow with it must not be published. */
export declare const stopsRun: (step: StepUpgrade) => boolean;
/**
 * Saved outputs of the steps, by step, under the new names and at the new places. An attempt before
 * this one may have run with the older version. A name that is there already stays.
 */
export declare function renameOutputs(outputs: Readonly<Record<string, unknown>>, steps: readonly StepUpgrade[]): Record<string, unknown>;
