/**
 * The longest time a step that only waits may take. Such a component bounds itself and sets
 * `deadlineExempt`, because the engine's deadline for every step (10 minutes) is for work that hangs.
 */
export const MAX_STEP_WAIT_MS = 15 * 60 * 1000;
