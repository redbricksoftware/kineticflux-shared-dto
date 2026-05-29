import type { HealthStatus } from './platformHealthTransition.entity.js';
export type HealthEntityKind = 'service' | 'store';
export declare class HealthEntitySnapshotDTO {
    id: string;
    kind: HealthEntityKind;
    displayName: string;
    status: HealthStatus;
    lastCheckAt: string | null;
    lastTransitionAt: string | null;
    errorSummary: string | null;
    detail: Record<string, unknown>;
}
