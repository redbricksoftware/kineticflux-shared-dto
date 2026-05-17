export interface PlatformEventLogActorContext {
    email: string;
    fullName: string;
}
export interface PlatformEventLogOrgContext {
    name: string;
    externalOrgId: string | null;
}
export declare class PlatformEventLogDTO {
    id: string;
    occurredAt: string;
    eventName: string;
    organizationId: string | null;
    organization: PlatformEventLogOrgContext | null;
    actorUserId: string | null;
    actor: PlatformEventLogActorContext | null;
    redactionStatus: 'redacted' | 'unredacted_safe' | 'dropped';
    payload: Record<string, unknown>;
    impersonationSessionId: string | null;
}
export declare class PlatformEventLogListDTO {
    items: PlatformEventLogDTO[];
    nextCursor: string | null;
}
