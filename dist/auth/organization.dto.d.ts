export declare class CreateOrganizationDTO {
    name: string;
    slug?: string;
}
export declare class UpdateOrganizationDTO {
    name?: string;
    slug?: string;
    isActive?: boolean;
    flowFailureContacts?: string[];
    externalOrgId?: string | null;
}
export declare class ListOrgsQueryDTO {
    search?: string;
    isActive?: 'true' | 'false';
    page?: number;
    pageSize?: number;
}
export declare class OrganizationSummaryDTO {
    organizationId: string;
    name: string;
    slug: string;
    isActive: boolean;
    memberCount: number;
    createdAt: string;
}
export declare class ListOrgsResponseDTO {
    items: OrganizationSummaryDTO[];
    total: number;
    page: number;
    pageSize: number;
}
