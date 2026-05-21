import type { HealthStatus } from './platformHealthTransition.entity';
export declare class HealthTransitionDTO {
    id: string;
    entityId: string;
    fromStatus: HealthStatus;
    toStatus: 'up' | 'down';
    atTs: string;
    errorSummary: string | null;
}
