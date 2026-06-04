import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { RoleENUM } from '../shared/enums/role.enum.js';

export class CreateMembershipDTO {
  @ApiProperty({
    description: 'The user to grant the role to.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  userId!: string;

  @ApiProperty({
    enum: RoleENUM,
    enumName: 'RoleENUM',
    description: 'Org-scoped role. Service rejects platform roles (PLATFORM_ADMIN, SUPER_ADMIN).',
  })
  @IsEnum(RoleENUM)
  roleENUM!: RoleENUM;
}

export class UpdateMembershipDTO {
  @ApiPropertyOptional({
    enum: RoleENUM,
    enumName: 'RoleENUM',
    description: 'New org-scoped role for this membership.',
  })
  @IsEnum(RoleENUM)
  @IsOptional()
  roleENUM?: RoleENUM;

  @ApiPropertyOptional({
    description: 'Toggle membership active state. Setting false records deactivatedAt.',
    example: true,
    type: Boolean,
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
