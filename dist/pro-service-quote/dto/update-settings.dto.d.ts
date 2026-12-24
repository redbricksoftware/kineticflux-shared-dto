/** A field that is left out stays as it is; null clears it. (shared-dto-011-03) */
export declare class UpdateProServiceQuoteSettingsDTO {
    defaultRateLowPerHour?: string | null;
    defaultRateHighPerHour?: string | null;
    webhookUrl?: string | null;
    webhookSecret?: string | null;
}
export interface ProServiceQuoteSettingsRead {
    defaultRateLowPerHour: string | null;
    defaultRateHighPerHour: string | null;
    webhookUrl: string | null;
    hasWebhookSecret: boolean;
    updatedAt: string;
}
