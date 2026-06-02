import { IsUUID, IsString, MaxLength, IsInt, IsISO8601, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PostConnectorUsageDTO {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  orgId!: string;

  @ApiProperty({ example: 'slack', maxLength: 64 })
  @IsString()
  @MaxLength(64)
  connectorSlug!: string;

  @ApiProperty({ example: 'POST', maxLength: 10 })
  @IsString()
  @MaxLength(10)
  method!: string;

  @ApiProperty({ example: '/conversations.list', maxLength: 512 })
  @IsString()
  @MaxLength(512)
  endpoint!: string;

  @ApiProperty({ example: 200 })
  @IsInt()
  statusCode!: number;

  @ApiProperty({ example: '2026-05-24T12:00:00.000Z' })
  @IsISO8601()
  occurredAt!: string;

  @ApiPropertyOptional({ format: 'uuid' })
  @IsOptional()
  @IsUUID()
  flowRunId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  vertexId?: string;

  @ApiPropertyOptional({ maxLength: 200 })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  idempotencyKey?: string;
}
