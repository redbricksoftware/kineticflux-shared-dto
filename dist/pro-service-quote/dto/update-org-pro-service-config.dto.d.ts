export declare class UpdateOrgProServiceConfigDTO {
    rateLowPerHour?: string;
    rateHighPerHour?: string;
}
export interface OrgProServiceConfigRead {
    organizationId: string;
    rateLowPerHour: string | null;
    rateHighPerHour: string | null;
    updatedAt: string;
}
