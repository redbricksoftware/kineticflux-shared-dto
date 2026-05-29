import type { ImpersonationElevationOutcome } from './impersonationElevation.entity.js';
export declare class ImpersonationElevationDTO {
    id: string;
    sessionId: string;
    requestedAt: string;
    method: string;
    route: string;
    routeParams: Record<string, string> | null;
    reason: string;
    outcome: ImpersonationElevationOutcome;
}
export declare class ImpersonationSessionDetailDTO {
    session: unknown;
    elevations: ImpersonationElevationDTO[];
}
