import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, IsUUID, Length } from 'class-validator';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum';

export class CreateConnectorInstanceDTO {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  connectorId: string;

  @ApiProperty({ minLength: 1, maxLength: 100 })
  @IsString()
  @Length(1, 100)
  name: string;

  @ApiPropertyOptional({ format: 'uuid', description: 'Required when connector authType !== NONE' })
  @IsUUID()
  @IsOptional()
  secretRefId?: string;

  @ApiPropertyOptional({ description: 'Free-form per-vendor metadata' })
  @IsObject()
  @IsOptional()
  metadata?: Record<string, unknown>;
}

export class UpdateConnectorInstanceDTO {
  @ApiPropertyOptional({ minLength: 1, maxLength: 100 })
  @IsString()
  @IsOptional()
  @Length(1, 100)
  name?: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsUUID()
  @IsOptional()
  secretRefId?: string;

  @ApiPropertyOptional()
  @IsBoolean()
  @IsOptional()
  enabled?: boolean;

  @ApiPropertyOptional()
  @IsObject()
  @IsOptional()
  metadata?: Record<string, unknown>;
}

export class ConnectorInstanceRowDTO {
  @ApiProperty({ format: 'uuid' })
  connectorInstanceId: string;

  @ApiProperty({ format: 'uuid' })
  organizationId: string;

  @ApiProperty({ format: 'uuid' })
  connectorId: string;

  @ApiProperty()
  connectorVendor: string;

  @ApiProperty()
  connectorDisplayName: string;

  @ApiPropertyOptional()
  connectorIcon: string | null;

  @ApiProperty({ enum: ConnectorStatusENUM })
  connectorStatus: ConnectorStatusENUM;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional({ format: 'uuid' })
  secretRefId: string | null;

  @ApiProperty()
  enabled: boolean;

  @ApiPropertyOptional({ description: 'ISO datetime' })
  lastUsedAt: string | null;

  @ApiProperty({ description: 'ISO datetime' })
  createdAt: string;

  @ApiProperty({ description: 'ISO datetime' })
  updatedAt: string;

  @ApiPropertyOptional({ format: 'uuid' })
  createdBy: string | null;
}
