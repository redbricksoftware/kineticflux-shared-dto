import { Organization } from '../../auth/organization.entity';
export declare class OrgProServiceConfig {
    organizationId: string;
    organization: Organization;
    rateLowPerHour: string | null;
    rateHighPerHour: string | null;
    updatedAt: Date;
}
