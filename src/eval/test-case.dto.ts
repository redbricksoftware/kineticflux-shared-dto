import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { EvalTypeENUM } from '../shared/enums/eval-type.enum';
import { ModelSelectionDTO } from './model-selection.dto';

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

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}

export class CreateTestCaseDTO {
  @ApiProperty()
  @IsString()
  name!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  @IsString()
  systemPrompt!: string;

  @ApiProperty()
  @IsString()
  userPrompt!: string;

  @ApiProperty()
  @IsString()
  inputData!: string;

  @ApiProperty({ enum: EvalTypeENUM })
  @IsEnum(EvalTypeENUM)
  evalType!: EvalTypeENUM;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  @IsOptional()
  expectedJson?: unknown;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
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
  name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  systemPrompt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  userPrompt?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  inputData?: string;

  @ApiPropertyOptional({ enum: EvalTypeENUM })
  @IsOptional()
  @IsEnum(EvalTypeENUM)
  evalType?: EvalTypeENUM;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  @IsOptional()
  expectedJson?: unknown;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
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
