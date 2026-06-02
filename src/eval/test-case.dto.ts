import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { EvalTypeENUM } from '../shared/enums/index.js';
import { ModelSelectionDTO } from './model-selection.dto.js';

export class TestCaseDTO {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty()
  name!: string;

  @ApiPropertyOptional({ nullable: true })
  description!: string | null;

  @ApiProperty()
  systemPrompt!: string;

  @ApiProperty()
  userPrompt!: string;

  @ApiProperty()
  inputData!: string;

  @ApiProperty({ enum: EvalTypeENUM })
  evalType!: EvalTypeENUM;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  expectedJson!: unknown | null;

  @ApiPropertyOptional({ nullable: true })
  expectedText!: string | null;

  @ApiPropertyOptional({ nullable: true })
  evalPrompt!: string | null;

  @ApiProperty({ type: [ModelSelectionDTO] })
  models!: ModelSelectionDTO[];

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  fieldOverrides!: unknown | null;

  @ApiProperty({ type: [String] })
  tags!: string[];

  @ApiProperty()
  enabled!: boolean;

  @ApiPropertyOptional({ nullable: true })
  createdBy!: string | null;

  @ApiPropertyOptional({ nullable: true })
  updatedBy!: string | null;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  updatedAt!: string;
}

export class CreateTestCaseDTO {
  @ApiProperty()
  @IsString()
  @MaxLength(200)
  name!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiProperty()
  @IsString()
  @MaxLength(20000)
  systemPrompt!: string;

  @ApiProperty()
  @IsString()
  @MaxLength(20000)
  userPrompt!: string;

  @ApiProperty()
  @IsString()
  @MaxLength(50000)
  inputData!: string;

  @ApiProperty({ enum: EvalTypeENUM })
  @IsEnum(EvalTypeENUM)
  evalType!: EvalTypeENUM;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  @IsOptional()
  expectedJson?: unknown;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50000)
  expectedText?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(20000)
  evalPrompt?: string;

  @ApiProperty({ type: [ModelSelectionDTO] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ModelSelectionDTO)
  models!: ModelSelectionDTO[];

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  @IsOptional()
  fieldOverrides?: unknown;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional({ default: true })
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}

export class UpdateTestCaseDTO {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(20000)
  systemPrompt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(20000)
  userPrompt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(50000)
  inputData?: string;

  @ApiPropertyOptional({ enum: EvalTypeENUM })
  @IsOptional()
  @IsEnum(EvalTypeENUM)
  evalType?: EvalTypeENUM;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  @IsOptional()
  expectedJson?: unknown;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  @MaxLength(50000)
  expectedText?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(20000)
  evalPrompt?: string;

  @ApiPropertyOptional({ type: [ModelSelectionDTO] })
  @IsOptional()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => ModelSelectionDTO)
  models?: ModelSelectionDTO[];

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  @IsOptional()
  fieldOverrides?: unknown;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
