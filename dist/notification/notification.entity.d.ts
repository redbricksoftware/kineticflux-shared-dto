import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';
/**
 * In-app notification row. Fed by the token-svc → svc billing-event bridge
 * (`BillingEventDTO`) plus direct svc-side producers (Flux D Phase 4).
 * Append-only, like `SecretAccessLog`: no update/delete audit trail — the
 * only mutation a row ever receives is `readAt` transitioning from null to a
 * timestamp when the recipient reads it.
 */
export declare class Notification {
    notificationId: string;
    organizationId: string;
    organization: Relation<Organization>;
    userId: string;
    user: Relation<User>;
    type: NotificationTypeENUM;
    title: string;
    body: string;
    data: Record<string, unknown>;
    readAt: Date | null;
    createdAt: Date;
}
