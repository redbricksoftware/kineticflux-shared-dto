export declare class PlatformLookupUserDTO {
    userId: string;
    emailOrUserName: string;
    name: string;
    primaryOrgId: string | null;
    primaryOrgName: string | null;
    orgMembershipCount: number;
}
export declare class PlatformLookupUserListDTO {
    items: PlatformLookupUserDTO[];
    nextCursor: string | null;
}
export declare class PlatformLookupOrgDTO {
    organizationId: string;
    name: string;
    externalOrgId: string | null;
}
export declare class PlatformLookupOrgListDTO {
    items: PlatformLookupOrgDTO[];
    nextCursor: string | null;
}
export declare class PlatformLookupUserMembershipDTO {
    organizationId: string;
    name: string;
    externalOrgId: string | null;
}
export declare class PlatformLookupUserMembershipListDTO {
    items: PlatformLookupUserMembershipDTO[];
    nextCursor: string | null;
}
