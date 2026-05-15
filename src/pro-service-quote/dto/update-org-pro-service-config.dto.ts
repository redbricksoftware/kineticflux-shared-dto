import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional } from 'class-validator';

export class UpdateOrgProServiceConfigDTO {
  @ApiProperty({ required: false }) @IsOptional() @IsNumberString()
  rateLowPerHour?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsNumberString()
  rateHighPerHour?: string;
}

export interface OrgProServiceConfigRead {
  organizationId: string;
  rateLowPerHour: string | null;
  rateHighPerHour: string | null;
  updatedAt: string;
}
