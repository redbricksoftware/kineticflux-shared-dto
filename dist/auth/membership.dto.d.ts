import { RoleENUM } from '../shared/enums/role.enum.js';
export declare class CreateMembershipDTO {
    userId: string;
    roleENUM: RoleENUM;
}
export declare class UpdateMembershipDTO {
    roleENUM?: RoleENUM;
    isActive?: boolean;
}
