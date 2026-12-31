/**
 * The most bytes, as JSON, of what a step got and gave that a run keeps. The runner shortens a step to that together,
 * and svc takes as much for each of the two: with a smaller limit there, svc refused what the runner had already
 * shortened, and the step was left without either. Below the 1 MiB that svc reads from a runner.
 */
export declare const AUDIT_MAX_BYTES = 1000000;
