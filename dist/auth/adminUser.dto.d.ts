import { RoleENUM } from '../shared/enums/role.enum';
export declare class CreateUserDTO {
    emailOrUserName: string;
    name: string;
    temporaryPassword: string;
}
export declare class UpdateUserDTO {
    name?: string;
    isAccountActive?: boolean;
}
export declare class GrantPlatformRoleDTO {
    roleENUM: RoleENUM;
}
