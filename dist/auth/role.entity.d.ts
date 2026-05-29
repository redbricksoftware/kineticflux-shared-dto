import { Relation } from 'typeorm';
import { RoleENUM } from '../shared/enums/role.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { RoleMembership } from './roleMembership.entity.js';
import { RolePermission } from './rolePermission.entity.js';
export declare class Role {
    roleId: string;
    name: string;
    description?: string;
    roleENUM: RoleENUM | null;
    rolePermissions: Relation<RolePermission[]>;
    roleMemberships: Relation<RoleMembership[]>;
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
