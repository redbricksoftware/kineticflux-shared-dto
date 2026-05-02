import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Permission } from './permission.entity';
import { Role } from './role.entity';
export declare class RolePermission {
    rolePermissionId: string;
    role: Relation<Role>;
    roleId: string;
    permission: Relation<Permission>;
    permissionId: string;
    standardFields: StandardFields;
}
