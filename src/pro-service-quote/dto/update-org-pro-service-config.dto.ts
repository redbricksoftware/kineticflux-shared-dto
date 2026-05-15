import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional } from 'class-validator';

export class UpdateOrgProServiceConfigDTO {
  @ApiProperty({ required: false }) @IsOptional() @IsNumberString({ no_symbols: true })
  rateLowPerHour?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsNumberString({ no_symbols: true })
  rateHighPerHour?: string;
}

export interface OrgProServiceConfigRead {
  organizationId: string;
  rateLowPerHour: string | null;
  rateHighPerHour: string | null;
  updatedAt: string;
}
