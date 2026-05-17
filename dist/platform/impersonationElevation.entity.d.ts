export type ImpersonationElevationOutcome = 'allowed' | 'denied';
export declare class ImpersonationElevation {
    id: string;
    sessionId: string;
    requestedAt: Date;
    method: string;
    route: string;
    routeParams: Record<string, string> | null;
    reason: string;
    outcome: ImpersonationElevationOutcome;
}
