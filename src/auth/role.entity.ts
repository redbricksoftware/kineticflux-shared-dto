import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { Column, Entity, OneToMany, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { RoleMembership } from './roleMembership.entity.js';
import { RolePermission } from './rolePermission.entity.js';

@Entity('roles')
export class Role {
  @ApiProperty({
    description: 'Stable UUID for this role.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  roleId!: string;

  @ApiProperty({
    description: 'Human-readable role name shown in the UI.',
    example: 'Org Admin',
    type: String,
  })
  @Column({ nullable: false })
  name!: string;

  @ApiPropertyOptional({
    description: 'Optional human-readable description of the role.',
    example: 'Full administrative access within an organization.',
    type: String,
  })
  @Column({ nullable: true })
  description?: string;

  @ApiPropertyOptional({
    enum: RoleENUM,
    enumName: 'RoleENUM',
    nullable: true,
    description: 'Stable enum identifier for built-in roles. Null for custom roles.',
  })
  @Column({ type: 'enum', enum: RoleENUM, enumName: 'role_enum', nullable: true })
  roleENUM!: RoleENUM | null;

  @OneToMany(() => RolePermission, (entity) => entity.role)
  rolePermissions!: Relation<RolePermission[]>;

  @OneToMany(() => RoleMembership, (entity) => entity.role)
  roleMemberships!: Relation<RoleMembership[]>;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}

export class CreateRoleDTO {
  @ApiProperty({
    description: 'Role name (required).',
    example: 'Flow Editor',
    type: String,
    minLength: 1,
  })
  @IsString()
  @MaxLength(255)
  name!: string;

  @ApiPropertyOptional({
    description: 'Optional role description.',
    example: 'Can edit and run flows but not manage members.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  description?: string;
}

export class UpdateRoleDTO {
  @ApiPropertyOptional({
    description: 'Role name.',
    example: 'Flow Editor',
    type: String,
    minLength: 1,
  })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({
    description: 'Role description.',
    example: 'Can edit and run flows but not manage members.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  description?: string;
}

export class BulkSetRolePermissionsDTO {
  @ApiProperty({
    description: 'Array of permission IDs to assign to the role. Replaces the entire permission set.',
    type: [String],
    example: ['4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', '5e4c2g3b-0c2d-5g4f-9e7f-2d3b4c5d6e7f'],
  })
  @IsArray()
  @IsUUID('all', { each: true })
  permissionIds!: string[];
}
