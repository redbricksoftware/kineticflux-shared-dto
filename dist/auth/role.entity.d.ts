import { RoleENUM } from '../shared/enums/role.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import { RoleMembership } from './roleMembership.entity';
import { RolePermission } from './rolePermission.entity';
export declare class Role {
    roleId: string;
    name: string;
    description?: string;
    roleENUM: RoleENUM | null;
    rolePermissions: RolePermission[];
    roleMemberships: RoleMembership[];
    standardFields: StandardFields;
}
export declare class CreateRoleDTO {
    name: string;
    description?: string;
}
export declare class UpdateRoleDTO {
    name?: string;
    description?: string;
}
export declare class BulkSetRolePermissionsDTO {
    permissionIds: string[];
}
