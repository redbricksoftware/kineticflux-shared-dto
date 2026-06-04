import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsObject, IsOptional, IsUUID } from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';

export class PreviewConnectorTestDTO {
  @ApiProperty({
    description: 'Catalog connector to materialize a transient client for.',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  connectorId!: string;

  @ApiPropertyOptional({
    description: 'Connector credentials JSON, same shape as CreateConnectorInstanceDTO.credsJson. Validated per connector.authType.',
    type: 'object',
    additionalProperties: true,
    example: { accessKeyId: 'AKIAIOSFODNN7EXAMPLE', secretAccessKey: 'secret' },
  })
  @IsObject()
  @IsOptional()
  credsJson?: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'Non-sensitive per-vendor metadata used by the probe (e.g. region, bucket, host).',
    type: 'object',
    additionalProperties: true,
    example: { region: 'us-east-1', bucket: 'my-data' },
  })
  @IsObject()
  @IsOptional()
  metadata?: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'Auth scheme to test against. Required for multi-auth connectors (e.g. generic_http) where the credential shape varies per scheme. When omitted the svc falls back to the catalog connector\'s default auth type.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    example: ConnectorAuthTypeENUM.BEARER,
  })
  @IsOptional()
  @IsEnum(ConnectorAuthTypeENUM)
  authType?: ConnectorAuthTypeENUM;
}

export class PreviewConnectorTestResultDTO {
  @ApiProperty({
    description: 'True when the probe succeeded. False when the credentials are unusable.',
    type: Boolean,
    example: true,
  })
  ok!: boolean;

  @ApiPropertyOptional({
    description: 'Vendor-specific failure detail when ok=false. Omitted on success.',
    type: String,
    example: 'HeadBucket failed: AccessDenied',
  })
  message?: string;
}
