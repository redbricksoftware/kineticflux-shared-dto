import { Relation } from 'typeorm';
import { PermissionENUM } from '../shared/enums/permission.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { RolePermission } from './rolePermission.entity.js';
export declare class Permission {
    permissionId: string;
    name: string;
    description?: string;
    permissionENUM: PermissionENUM;
    rolePermissions: Relation<RolePermission[]>;
    standardFields: StandardFields;
}
