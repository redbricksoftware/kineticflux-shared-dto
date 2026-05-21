export type HealthStatus = 'up' | 'down' | 'unknown';
export declare class PlatformHealthTransition {
    id: string;
    entityId: string;
    fromStatus: HealthStatus;
    toStatus: 'up' | 'down';
    atTs: Date;
    errorSummary: string | null;
    createdAt: Date;
}
