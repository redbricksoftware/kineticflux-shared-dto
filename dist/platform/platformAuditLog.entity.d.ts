export type PlatformAuditActorRole = 'PLATFORM_ADMIN' | 'SUPER_ADMIN' | 'ORG_ADMIN';
export declare class PlatformAuditLog {
    id: string;
    createdAt: Date;
    actorUserId: string;
    actorRole: PlatformAuditActorRole;
    action: string;
    targetOrgId: string | null;
    targetResourceType: string | null;
    targetResourceId: string | null;
    metadata: Record<string, unknown> | null;
    impersonationSessionId: string | null;
}
