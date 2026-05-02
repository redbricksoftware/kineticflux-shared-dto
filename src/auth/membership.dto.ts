import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional, IsUUID } from 'class-validator';
import { RoleENUM } from '../shared/enums/role.enum';

export class CreateMembershipDTO {
  @ApiProperty({ description: 'The user to grant the role to.' })
  @IsUUID()
  userId: string;

  @ApiProperty({
    enum: RoleENUM,
    description: 'Org-scoped role. Service rejects platform roles (PLATFORM_ADMIN, SUPER_ADMIN).',
  })
  @IsEnum(RoleENUM)
  roleENUM: RoleENUM;
}

export class UpdateMembershipDTO {
  @ApiPropertyOptional({ enum: RoleENUM })
  @IsEnum(RoleENUM)
  @IsOptional()
  roleENUM?: RoleENUM;

  @ApiPropertyOptional({ description: 'Toggle membership active state. Setting false records deactivatedAt.' })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
