import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation, RelationId } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Permission } from './permission.entity';
import { Role } from './role.entity';

@Entity('role_permissions')
export class RolePermission {
  @PrimaryGeneratedColumn('uuid')
  rolePermissionId: string;

  @ManyToOne(() => Role, (role) => role.rolePermissions, { nullable: false })
  @JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' })
  role: Relation<Role>;

  @RelationId((thisEntity: RolePermission) => thisEntity.role)
  roleId: string;

  @ManyToOne(() => Permission, (entity) => entity.rolePermissions, { nullable: false })
  @JoinColumn({ name: 'permissionId', referencedColumnName: 'permissionId' })
  permission: Relation<Permission>;

  @RelationId((thisEntity: RolePermission) => thisEntity.permission)
  permissionId: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
