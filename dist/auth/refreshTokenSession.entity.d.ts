import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { User } from './user.entity.js';
export declare class RefreshTokenSession {
    refreshTokenSessionId: string;
    jtiSha256: string;
    platform: string;
    deviceInfo?: string;
    lastUsed: Date;
    expiresAt: Date;
    user: Relation<User>;
    userId: string;
    standardFields: StandardFields;
}
