import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Permission } from './permission.entity.js';
import { Role } from './role.entity.js';
export declare class RolePermission {
    rolePermissionId: string;
    role: Relation<Role>;
    roleId: string;
    permission: Relation<Permission>;
    permissionId: string;
    standardFields: StandardFields;
}
