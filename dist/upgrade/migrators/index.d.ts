import type { MigratorRegistry, UnstampedDefaults } from '../types.js';
/**
 * All migrators, by componentId and version. Each needs a changelog entry with `upgrade` `auto` or
 * `decide` (scripts/check-component-changelog.ts) and a saved graph in tests/upgrade/savedGraphs.ts.
 * Nothing here may import a component: svc loads this without the packages of the vendors.
 */
export declare const MIGRATORS: MigratorRegistry;
/**
 * What an empty field of a step without a version stands for, where the live default is another one.
 * Nobody knows how old such a step is, so it is not moved, but a run fills in the defaults: without
 * this, a new default would change what the step does and nobody would see it.
 */
export declare const UNSTAMPED_DEFAULTS: UnstampedDefaults;
