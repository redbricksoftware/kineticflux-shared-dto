import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, Relation, RelationId, Unique } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Permission } from './permission.entity.js';
import { Role } from './role.entity.js';

@Entity('role_permissions')
@Unique('UQ_role_permissions_role_permission', ['roleId', 'permissionId'])
export class RolePermission {
  @ApiProperty({
    description: 'Stable UUID for this role-permission link row.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  rolePermissionId: string;

  @ManyToOne(() => Role, (role) => role.rolePermissions, { nullable: false })
  @JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' })
  role: Relation<Role>;

  @ApiProperty({
    description: 'UUID of the role this row links.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @RelationId((thisEntity: RolePermission) => thisEntity.role)
  roleId: string;

  @ManyToOne(() => Permission, (entity) => entity.rolePermissions, { nullable: false })
  @JoinColumn({ name: 'permissionId', referencedColumnName: 'permissionId' })
  permission: Relation<Permission>;

  @ApiProperty({
    description: 'UUID of the permission this row links.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @RelationId((thisEntity: RolePermission) => thisEntity.permission)
  permissionId: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
