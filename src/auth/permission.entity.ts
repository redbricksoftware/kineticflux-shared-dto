import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, OneToMany, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { PermissionENUM } from '../shared/enums/permission.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { RolePermission } from './rolePermission.entity.js';

@Entity('permissions')
export class Permission {
  @ApiProperty({
    description: 'Stable UUID for this permission.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  permissionId!: string;

  @ApiProperty({
    description: 'Human-readable permission name shown in the UI.',
    example: 'Read flows',
    type: String,
  })
  @Column({ nullable: false })
  name!: string;

  @ApiPropertyOptional({
    description: 'Optional human-readable description of what the permission allows.',
    example: 'View flow definitions and run history.',
    type: String,
  })
  @Column({ nullable: true })
  description?: string;

  @ApiProperty({
    enum: PermissionENUM,
    enumName: 'PermissionENUM',
    description: 'Stable enum identifier for the permission. Unique across all permissions.',
  })
  @Index({ unique: true })
  @Column({ type: 'enum', enum: PermissionENUM, enumName: 'permission_enum', nullable: false })
  permissionENUM!: PermissionENUM;

  @OneToMany(() => RolePermission, (entity) => entity.permission)
  rolePermissions!: Relation<RolePermission[]>;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
