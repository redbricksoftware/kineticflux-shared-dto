import type { PlatformAuditActorRole } from './platformAuditLog.entity.js';
export declare class PlatformAuditLogDTO {
    id: string;
    createdAt: string;
    actorUserId: string;
    actorRole: PlatformAuditActorRole;
    action: string;
    targetOrgId: string | null;
    targetResourceType: string | null;
    targetResourceId: string | null;
    metadata: Record<string, unknown> | null;
    impersonationSessionId: string | null;
}
export declare class PlatformAuditLogListDTO {
    items: PlatformAuditLogDTO[];
    nextCursor: string | null;
}
