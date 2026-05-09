import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, IsUrl } from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum';

export class CatalogConnectorDTO {
  @ApiProperty({ format: 'uuid' })
  connectorId: string;

  @ApiProperty()
  vendor: string;

  @ApiProperty()
  displayName: string;

  @ApiProperty({ enum: ConnectorCategoryENUM })
  category: ConnectorCategoryENUM;

  @ApiPropertyOptional()
  icon: string | null;

  @ApiProperty({ enum: ConnectorAuthTypeENUM })
  authType: ConnectorAuthTypeENUM;

  @ApiProperty({ enum: ConnectorStatusENUM })
  status: ConnectorStatusENUM;

  @ApiPropertyOptional()
  docsUrl: string | null;

  @ApiPropertyOptional()
  deprecationNote: string | null;
}

export class CreateCatalogConnectorDTO {
  @ApiProperty({ description: "Vendor slug, e.g. 'adp'" })
  @IsString()
  vendor: string;

  @ApiProperty()
  @IsString()
  displayName: string;

  @ApiProperty({ enum: ConnectorCategoryENUM })
  @IsEnum(ConnectorCategoryENUM)
  category: ConnectorCategoryENUM;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  icon?: string;

  @ApiProperty({ enum: ConnectorAuthTypeENUM })
  @IsEnum(ConnectorAuthTypeENUM)
  authType: ConnectorAuthTypeENUM;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  docsUrl?: string;

  @ApiPropertyOptional({ enum: ConnectorStatusENUM })
  @IsOptional()
  @IsEnum(ConnectorStatusENUM)
  status?: ConnectorStatusENUM;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  deprecationNote?: string;
}

export class UpdateCatalogConnectorDTO {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  displayName?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  icon?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsUrl()
  docsUrl?: string;

  @ApiPropertyOptional({ enum: ConnectorStatusENUM })
  @IsOptional()
  @IsEnum(ConnectorStatusENUM)
  status?: ConnectorStatusENUM;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  deprecationNote?: string;
}
