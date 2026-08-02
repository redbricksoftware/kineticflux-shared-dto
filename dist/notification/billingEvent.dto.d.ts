import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';
/**
 * Internal bridge body: token-svc → svc, POSTed when a billing-relevant
 * event (credit threshold crossed, credit cutoff hit, overage, tier rate
 * change) needs to fan out to in-app + email notifications. svc resolves
 * `recipientUserIds`/`emailRecipients` against each recipient's
 * `NotificationPreferencesDTO` (honoring `disabledTypes`) before persisting
 * `Notification` rows / sending SES email. Not exposed to the browser.
 */
export declare class BillingEventDTO {
    organizationId: string;
    eventId?: string;
    type: NotificationTypeENUM;
    title: string;
    body: string;
    data?: Record<string, unknown>;
    recipientUserIds?: string[];
    emailRecipients?: string[];
}
