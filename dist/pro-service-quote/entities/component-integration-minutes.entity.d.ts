import { User } from '../../auth/user.entity';
export declare class ComponentIntegrationMinutes {
    componentName: string;
    minutesLow: number;
    minutesHigh: number;
    updatedByUserId: string | null;
    updatedBy: User | null;
    updatedAt: Date;
}
