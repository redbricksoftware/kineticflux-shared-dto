import { PermissionENUM } from '../shared/enums/permission.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import { RolePermission } from './rolePermission.entity';
export declare class Permission {
    permissionId: string;
    name: string;
    description?: string;
    permissionENUM: PermissionENUM;
    rolePermissions: RolePermission[];
    standardFields: StandardFields;
}
