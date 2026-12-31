/**
 * Fields and outputs that a version made harder to fit: gone, another type, fewer choices, or required.
 * With it a fault that the move brings is told from one that the step had already: only the first stops a
 * run before its first step (D137). By component and name, with the last such version. The versions up to
 * runner 0.0.1021 were read from the builds in the history of this repository, each as its last build
 * had it: what changed without a new version was a fault of the step from then on. Since then
 * scripts/check-component-changelog.ts names each one that is missing here.
 */
export interface ChangedFields {
    readonly inputs?: Readonly<Record<string, number>>;
    readonly outputs?: Readonly<Record<string, number>>;
}
export declare const CHANGED_FIELDS: Readonly<Record<string, ChangedFields>>;
