export type PlatformEventLogRedactionStatus = 'redacted' | 'unredacted_safe' | 'dropped';
export declare class PlatformEventLog {
    id: string;
    occurredAt: Date;
    eventName: string;
    organizationId: string | null;
    actorUserId: string | null;
    payload: Record<string, unknown>;
    redactionStatus: PlatformEventLogRedactionStatus;
    impersonationSessionId: string | null;
}
