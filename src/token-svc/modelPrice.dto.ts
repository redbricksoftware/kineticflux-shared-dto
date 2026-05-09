import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumberString, IsOptional, IsString, Length, Matches } from 'class-validator';

const microOpts = { description: 'Integer micro-cents per token (BIGINT-safe string).', type: String, example: '1500' };

export class SetModelPriceDTO {
  @ApiProperty(microOpts)
  @IsNumberString({ no_symbols: true })
  inputMicroCentsPerToken!: string;

  @ApiProperty(microOpts)
  @IsNumberString({ no_symbols: true })
  outputMicroCentsPerToken!: string;

  @ApiProperty(microOpts)
  @IsNumberString({ no_symbols: true })
  cacheWriteMicroCentsPerToken!: string;

  @ApiProperty(microOpts)
  @IsNumberString({ no_symbols: true })
  cacheReadMicroCentsPerToken!: string;

  @ApiPropertyOptional({ description: 'ISO-4217 currency code; defaults to USD.', example: 'USD', type: String })
  @IsString()
  @IsOptional()
  @Length(3, 3)
  @Matches(/^[A-Z]{3}$/)
  currency?: string;
}

export class ModelPriceRowDTO {
  @ApiProperty({ description: 'Price row id.', type: String, format: 'uuid' })
  id!: string;

  @ApiProperty({ description: 'Owning model id.', type: String, format: 'uuid' })
  modelId!: string;

  @ApiProperty(microOpts)
  inputMicroCentsPerToken!: string;

  @ApiProperty(microOpts)
  outputMicroCentsPerToken!: string;

  @ApiProperty(microOpts)
  cacheWriteMicroCentsPerToken!: string;

  @ApiProperty(microOpts)
  cacheReadMicroCentsPerToken!: string;

  @ApiProperty({ description: 'ISO-4217 currency code.', example: 'USD', type: String })
  currency!: string;

  @ApiProperty({ description: 'Effective-from datetime.', type: String, format: 'date-time' })
  effectiveFrom!: string;

  @ApiPropertyOptional({ description: 'Effective-to datetime; null = current.', type: String, format: 'date-time', nullable: true })
  effectiveTo!: string | null;
}
