import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { User } from './user.entity';
export declare class RefreshTokenSession {
    refreshTokenSessionId: string;
    refreshTokenHash: string;
    platform: string;
    deviceInfo?: string;
    lastUsed: Date;
    expiresAt: Date;
    user: Relation<User>;
    userId: string;
    standardFields: StandardFields;
}
