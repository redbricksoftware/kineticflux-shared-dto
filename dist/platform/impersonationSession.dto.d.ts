import type { ImpersonationEndReason } from './impersonationSession.entity.js';
export declare class StartImpersonationBodyDTO {
    targetUserId: string;
    targetOrgId: string;
    reason: string;
}
export declare class ImpersonationSessionDTO {
    id: string;
    adminUserId: string;
    targetUserId: string;
    targetOrgId: string;
    reason: string;
    startedAt: string;
    expiresAt: string;
    lastActivityAt: string;
    endedAt: string | null;
    endReason: ImpersonationEndReason | null;
}
export declare class ImpersonationActorContextDTO {
    emailOrUserName: string;
    name: string;
}
export declare class ImpersonationOrgContextDTO {
    name: string;
    externalOrgId: string | null;
}
export declare class ImpersonationCurrentDTO {
    session: ImpersonationSessionDTO;
    targetUser: ImpersonationActorContextDTO;
    targetOrg: ImpersonationOrgContextDTO;
}
export declare class ImpersonationHistoryRowDTO {
    session: ImpersonationSessionDTO;
    admin: ImpersonationActorContextDTO;
    targetUser: ImpersonationActorContextDTO;
    targetOrg: ImpersonationOrgContextDTO;
    elevationCount: number;
}
export declare class ImpersonationHistoryListDTO {
    items: ImpersonationHistoryRowDTO[];
    nextCursor: string | null;
}
