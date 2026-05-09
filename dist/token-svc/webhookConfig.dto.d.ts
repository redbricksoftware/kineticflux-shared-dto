export declare class UpdateOrgWebhooksDTO {
    alertWebhookUrl?: string;
    alertWebhookSecret?: string;
    billingWebhookUrl?: string;
    billingWebhookSecret?: string;
    emailRecipients?: string[];
    billingExportDayOfMonth?: number;
}
export declare class OrgWebhooksDTO {
    orgId: string;
    alertWebhookUrl: string | null;
    alertWebhookConfigured: boolean;
    billingWebhookUrl: string | null;
    billingWebhookConfigured: boolean;
    emailRecipients: string[];
    billingExportDayOfMonth: number;
}
