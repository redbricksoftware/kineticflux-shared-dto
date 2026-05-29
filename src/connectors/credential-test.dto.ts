import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsInt, IsObject, IsOptional, IsString, Min } from 'class-validator';
import { CredentialTestStatusENUM } from '../shared/enums/index.js';

export class CredentialTestRequestDTO {
  @ApiProperty({ description: 'Field values keyed by CredentialFieldDTO.key. SECRET-typed fields travel over TLS only.' })
  @IsObject()
  fields!: Record<string, string>;
}

export class CredentialTestResponseDTO {
  @ApiProperty({ enum: CredentialTestStatusENUM })
  @IsEnum(CredentialTestStatusENUM)
  status!: CredentialTestStatusENUM;

  @ApiProperty()
  @IsInt()
  @Min(0)
  durationMs!: number;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  reason?: string;
}
