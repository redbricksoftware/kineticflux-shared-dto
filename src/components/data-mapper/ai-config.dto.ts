// shared-dto/src/components/data-mapper/ai-config.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsIn, IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidateIf } from 'class-validator';

export class AiConfigDTO {
  @ApiProperty({ maxLength: 16384, description: 'System / user prompt injected alongside the source payload.' })
  @IsString()
  @MaxLength(16384)
  prompt!: string;

  /**
   * Either the literal string `'wholePayload'` (send the entire source object) or
   * an array of field-path strings to extract before sending.
   */
  @ApiProperty({
    oneOf: [{ type: 'string', enum: ['wholePayload'] }, { type: 'array', items: { type: 'string' } }],
    description: "'wholePayload' or an array of field paths to include in the AI context",
  })
  @ValidateIf((o: AiConfigDTO) => o.bindings !== 'wholePayload')
  @IsArray()
  @IsString({ each: true })
  @ValidateIf((o: AiConfigDTO) => o.bindings === 'wholePayload')
  @IsIn(['wholePayload'])
  bindings!: 'wholePayload' | string[];

  @ApiProperty({ maxLength: 128, description: 'Model identifier passed to the LLM connector.' })
  @IsString()
  @MaxLength(128)
  model!: string;

  @ApiPropertyOptional({ minimum: 0, maximum: 1, description: 'Sampling temperature (0 = deterministic, 1 = max creativity).' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  temperature?: number;
}
