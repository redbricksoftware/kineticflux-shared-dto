import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Permission } from './permission.entity.js';
import { Role } from './role.entity.js';
export declare class RolePermission {
    rolePermissionId: string;
    roleId: string;
    role: Relation<Role>;
    permissionId: string;
    permission: Relation<Permission>;
    standardFields: StandardFields;
}
