import { Relation } from 'typeorm';
import { RoleMembership } from './roleMembership.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
export declare class User {
    userId: string;
    emailOrUserName: string;
    name: string;
    hashedPassword?: string;
    verificationCode: string;
    verificationCodeExpiry?: Date;
    userVerified: boolean;
    googleUserId?: string;
    appleUserId?: string;
    facebookUserId?: string;
    tokenVersion: number;
    passwordResetCodeHash?: string | null;
    passwordResetCodeExpiresAt?: Date | null;
    preferredLanguage?: string;
    preferredTheme?: string;
    notificationPreferences?: Record<string, unknown>;
    isAccountActive: boolean;
    mustChangePassword: boolean;
    roleMemberships: Relation<RoleMembership[]>;
    standardFields: StandardFields;
}
