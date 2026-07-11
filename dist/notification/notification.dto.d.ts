import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';
/**
 * Read-side projection of `Notification` for the in-app notification
 * list/detail endpoints. Timestamps travel over the wire as ISO strings, not
 * `Date` objects.
 */
export declare class NotificationDTO {
    notificationId: string;
    organizationId: string;
    userId: string;
    type: NotificationTypeENUM;
    title: string;
    body: string;
    data: Record<string, unknown>;
    readAt: string | null;
    createdAt: string;
}
export declare class NotificationListDTO {
    items: NotificationDTO[];
    nextCursor: string | null;
}
/**
 * Per-user notification delivery preferences. `disabledTypes` opts a user out
 * of specific `NotificationTypeENUM` kinds while leaving the rest enabled.
 */
export declare class NotificationPreferencesDTO {
    emailEnabled: boolean;
    webhookEnabled: boolean;
    disabledTypes: NotificationTypeENUM[];
}
/** PATCH body for `NotificationPreferencesDTO` — a partial merge onto the existing (or default) row. */
export declare class UpdateNotificationPreferencesDTO {
    emailEnabled?: boolean;
    webhookEnabled?: boolean;
    disabledTypes?: NotificationTypeENUM[];
}
