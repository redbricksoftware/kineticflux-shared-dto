export type ImpersonationEndReason = 'user' | 'idle' | 'hard_cap' | 'revoked';
export declare class ImpersonationSession {
    id: string;
    adminUserId: string;
    targetUserId: string;
    targetOrgId: string;
    reason: string;
    startedAt: Date;
    expiresAt: Date;
    lastActivityAt: Date;
    endedAt: Date | null;
    endReason: ImpersonationEndReason | null;
}
