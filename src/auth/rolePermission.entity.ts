import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, Relation, Unique } from 'typeorm';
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
  rolePermissionId!: string;

  @ApiProperty({
    description: 'UUID of the role this row links.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  // Explicit FK column (not @RelationId): a real persisted column is required so
  // the @Unique('UQ_role_permissions_role_permission', ['roleId','permissionId'])
  // metadata resolves AND the rbacSeed upsert's conflictPaths:['roleId','permissionId']
  // can map to a column. @RelationId properties live in TypeORM's relationIds set,
  // not its columns set, so neither @Unique nor upsert conflictPaths can resolve
  // them — which crashed DataSource init on a fresh DB. Mirrors the house pattern
  // in trigger.entity.ts / connectorInstanceUsage.entity.ts (FK @Column + relation
  // over the same column name).
  @Column({ type: 'uuid', nullable: false })
  roleId!: string;

  @ManyToOne(() => Role, (role) => role.rolePermissions, { nullable: false })
  @JoinColumn({ name: 'roleId', referencedColumnName: 'roleId' })
  role!: Relation<Role>;

  @ApiProperty({
    description: 'UUID of the permission this row links.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  permissionId!: string;

  @ManyToOne(() => Permission, (entity) => entity.rolePermissions, { nullable: false })
  @JoinColumn({ name: 'permissionId', referencedColumnName: 'permissionId' })
  permission!: Relation<Permission>;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
