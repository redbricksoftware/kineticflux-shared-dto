import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsOptional, IsString, IsUUID } from 'class-validator';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RoleENUM } from '../shared/enums/role.enum';
import { StandardFields } from '../shared/models/standardField.entity';
import { RoleMembership } from './roleMembership.entity';
import { RolePermission } from './rolePermission.entity';

@Entity('Roles')
export class Role {
  @PrimaryGeneratedColumn('uuid')
  roleId: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'enum', enum: RoleENUM, nullable: true })
  roleENUM: RoleENUM | null;

  @OneToMany(() => RolePermission, (entity) => entity.role)
  rolePermissions: RolePermission[];

  @OneToMany(() => RoleMembership, (entity) => entity.role)
  roleMemberships: RoleMembership[];

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateRoleDTO {
  @ApiProperty({ description: 'Role name', minLength: 1 })
  @IsString()
  name: string;

  @ApiPropertyOptional({ description: 'Role description' })
  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateRoleDTO {
  @ApiPropertyOptional({ description: 'Role name', minLength: 1 })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Role description' })
  @IsString()
  @IsOptional()
  description?: string;
}

export class BulkSetRolePermissionsDTO {
  @ApiProperty({ description: 'Array of permission IDs to assign to the role', type: [String] })
  @IsArray()
  @IsUUID('all', { each: true })
  permissionIds: string[];
}
