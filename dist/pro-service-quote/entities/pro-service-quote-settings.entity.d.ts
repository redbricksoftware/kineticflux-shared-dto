import { Relation } from 'typeorm';
import { User } from '../../auth/user.entity.js';
export declare class ProServiceQuoteSettings {
    id: 'singleton';
    defaultRateLowPerHour: string | null;
    defaultRateHighPerHour: string | null;
    webhookUrl: string | null;
    webhookSecretEncrypted: string | null;
    updatedByUserId: string | null;
    updatedBy: Relation<User> | null;
    updatedAt: Date;
}
