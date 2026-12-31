import type { ComponentChangelogEntry } from '../components/component-changelog.dto.js';
export type StepValues = Record<string, unknown>;
/** What a migrator says about one input. */
export type MigratorNote = 
/** For information, when the values do not say it. */
{
    kind: 'changed';
    input: string;
    text: string;
}
/**
 * A person must look. `proposed` is the best guess, if there is one. The value stays as it was
 * until there is an answer.
 */
 | {
    kind: 'decide';
    input: string;
    about: 'value' | 'wire' | 'missing';
    reason: string;
    proposed?: unknown;
};
export interface MigratorStep {
    readonly values: Readonly<StepValues>;
    /** The inputs that a wire leads to, and where each wire begins. */
    readonly wired: ReadonlyMap<string, readonly {
        step: string;
        output: string;
    }[]>;
    /** The ids of all steps of the flow. */
    readonly steps: ReadonlySet<string>;
}
/**
 * A value that has another place inside of what the step gives. The first name is the output. null
 * stands for the place in a list; `to` has as many of them as `from`, at the same places.
 */
export interface MovedPath {
    readonly from: readonly (string | null)[];
    readonly to: readonly (string | null)[];
    /** Only a reference that ends there, not one to something inside of it. */
    readonly exact?: true;
}
export interface MigratorResult {
    values: StepValues;
    /** Old name to new name. The value and the wires are moved by `upgradeGraph`. */
    renamedInputs?: Readonly<Record<string, string>>;
    /** Old name to new name. The wires and the references in other steps are moved by `upgradeGraph`. */
    renamedOutputs?: Readonly<Record<string, string>>;
    /**
     * The references in other steps are moved by `upgradeGraph`; the longest `from` that fits wins. Only
     * one version of a component can have these: a second one would have to begin where the first ended.
     */
    movedPaths?: readonly MovedPath[];
    /**
     * Outputs that hold something else now, by name, with the reason. A person is asked when a step reads
     * one of them whole, by a wire or by a reference: nobody knows what that step does with it.
     */
    reshapedOutputs?: Readonly<Record<string, string>>;
    notes?: readonly MigratorNote[];
}
/**
 * Moves a step to one version from the version before. Pure. It acts on the shape it finds, not
 * only on the number: a person may have filled in new fields on a step of an old version. A second
 * run changes nothing.
 */
export type Migrator = (step: MigratorStep) => MigratorResult;
/** By componentId, then by the version that the migrator leads to. */
export type MigratorRegistry = Readonly<Record<string, Readonly<Record<number, Migrator>>>>;
/** By componentId, then by input: the value that a field has that a step without a version left out. */
export type UnstampedDefaults = Readonly<Record<string, Readonly<Record<string, unknown>>>>;
export interface UpgradableNode {
    id: string;
    type?: string;
    data?: Record<string, unknown>;
}
export interface UpgradableEdge {
    source: string;
    sourceHandle?: string | null;
    target: string;
    targetHandle?: string | null;
    data?: Record<string, unknown>;
}
export interface UpgradableGraph {
    nodes: UpgradableNode[];
    edges: UpgradableEdge[];
}
export type UpgradeDecision = {
    value: unknown;
}
/**
 * About a wire: it stays as it is. About a missing value: it stays empty for now. About the shape of
 * an output: the steps that read it get the new one. About a field that is gone: its value goes.
 */
 | {
    keep: true;
};
export interface UpgradeOptions {
    /** Only these steps. Absent: all. */
    only?: ReadonlySet<string>;
    /** What a person answered, by step and by input. */
    decisions?: Readonly<Record<string, Readonly<Record<string, UpgradeDecision>>>>;
    /** For steps without a version. `current`: it was made with the live version. `first`: it is version 1. */
    unstamped?: Readonly<Record<string, 'current' | 'first'>>;
}
export type UpgradeStatus = 
/** Moved. The only status that changes the graph, but for the defaults of `unstamped`. `faults` names what did not fit before either. */
'upgraded'
/** A migrator cannot know what was meant. */
 | 'decide'
/** The live version does not take a value or a wire that the version of the step took. (D137) */
 | 'review'
/**
 * The step has no version, or something that is none, so nobody knows whether it is old. It stays
 * without one; only the empty fields in UNSTAMPED_DEFAULTS are filled in, and are in `changes`.
 */
 | 'unstamped'
/** The version is higher than the live one here. */
 | 'newer'
/** A migrator threw. */
 | 'failed';
export interface UpgradeChange {
    kind: 'changed' | 'added' | 'removed' | 'renamed';
    input: string;
    to?: string;
    old?: unknown;
    new?: unknown;
    /** A secret, a connection, or a field that is gone, which may have been one: `old` and `new` are left out. */
    secret?: true;
    text?: string;
}
export interface UpgradeQuestion {
    input: string;
    /**
     * `gone`: the field is gone, and a value is saved there. `output`: an output with this name is gone,
     * and a wire begins there or `readers` read it. `shape`: the output holds
     * something else now, and the `readers` read it whole.
     */
    about: 'value' | 'wire' | 'missing' | 'gone' | 'output' | 'shape';
    reason: string;
    old?: unknown;
    proposed?: unknown;
    secret?: true;
    /** With `shape` and `output`: the fields that read it. */
    readers?: Reader[];
}
/** A field of another step. */
export interface Reader {
    nodeId: string;
    input: string;
}
export interface RenamedOutput {
    from: string;
    to: string;
    wires: number;
    references: Reader[];
}
/** References below an output; a wire always brings the whole output. */
export interface MovedReference extends MovedPath {
    references: Reader[];
}
export interface StepUpgrade {
    nodeId: string;
    componentId: string;
    /** null: the step has no version, or something that is none. */
    from: number | null;
    to: number;
    status: UpgradeStatus;
    changes: UpgradeChange[];
    questions: UpgradeQuestion[];
    /** All outputs that have a new name, also those that nothing in the graph reads. */
    outputs: RenamedOutput[];
    /** All values that have another place inside of the outputs, also those that nothing in the graph reads. */
    paths: MovedReference[];
    /** With `upgraded`: what the step lacked in its own version too. They hold nothing back; the step fails when it is reached, as before. */
    faults: UpgradeQuestion[];
    /** The breaking entries between the two versions. */
    entries: ComponentChangelogEntry[];
    /** With `failed`: the version whose migrator failed. */
    failedAt?: number;
}
export interface GraphUpgrade<G extends UpgradableGraph = UpgradableGraph> {
    /** The same object when nothing changed. */
    graph: G;
    /** Only steps with something to say. */
    steps: StepUpgrade[];
}
