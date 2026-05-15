import { User } from '../../auth/user.entity';
export declare class ProServiceQuoteSettings {
    id: 'singleton';
    defaultRateLowPerHour: string | null;
    defaultRateHighPerHour: string | null;
    webhookUrl: string | null;
    webhookSecretEncrypted: string | null;
    updatedByUserId: string | null;
    updatedBy: User | null;
    updatedAt: Date;
}
