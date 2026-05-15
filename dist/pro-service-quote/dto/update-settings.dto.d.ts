export declare class UpdateProServiceQuoteSettingsDTO {
    defaultRateLowPerHour?: string;
    defaultRateHighPerHour?: string;
    webhookUrl?: string;
    webhookSecret?: string;
}
export interface ProServiceQuoteSettingsRead {
    defaultRateLowPerHour: string | null;
    defaultRateHighPerHour: string | null;
    webhookUrl: string | null;
    hasWebhookSecret: boolean;
    updatedAt: string;
}
