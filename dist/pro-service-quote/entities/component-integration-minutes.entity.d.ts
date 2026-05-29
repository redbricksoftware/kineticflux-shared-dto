import { Relation } from 'typeorm';
import { User } from '../../auth/user.entity.js';
export declare class ComponentIntegrationMinutes {
    componentName: string;
    minutesLow: number;
    minutesHigh: number;
    updatedByUserId: string | null;
    updatedBy: Relation<User> | null;
    updatedAt: Date;
}
