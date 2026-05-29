import { Relation } from 'typeorm';
import { Organization } from '../../auth/organization.entity.js';
export declare class OrgProServiceConfig {
    organizationId: string;
    organization: Relation<Organization>;
    rateLowPerHour: string | null;
    rateHighPerHour: string | null;
    updatedAt: Date;
}
