// shared-dto/src/components/data-mapper/ai-config.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidationArguments, ValidatorConstraint, ValidatorConstraintInterface, Validate } from 'class-validator';
import { PATH_REGEX, PATH_REGEX_MESSAGE } from './field-mapping.dto.js';

/**
 * shared-dto-03-F1: The previous dual-@ValidateIf pattern was broken — class-validator
 * AND-combines every @ValidateIf on a property, so `bindings !== 'wholePayload'` AND
 * `bindings === 'wholePayload'` can never both be true, making the AND always false and
 * skipping ALL validators. Replaced with a single custom constraint that validates both
 * branches correctly.
 */
@ValidatorConstraint({ name: 'isBindings', async: false })
export class IsBindingsConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, _args: ValidationArguments): boolean {
    if (value === 'wholePayload') return true;
    if (Array.isArray(value) && value.every((v) => typeof v === 'string' && PATH_REGEX.test(v))) return true;
    return false;
  }
  defaultMessage(_args: ValidationArguments): string {
    return `bindings must be the literal 'wholePayload' or an array of field paths, each of which ${PATH_REGEX_MESSAGE}`;
  }
}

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
  @Validate(IsBindingsConstraint)
  bindings!: 'wholePayload' | string[];

  /** @deprecated Has no effect: the model is that of the connected step. Accepted because saved flows hold it. (shared-dto-003-06) */
  @ApiPropertyOptional({ maxLength: 128, deprecated: true })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  model?: string;

  @ApiPropertyOptional({ minimum: 0, maximum: 1, description: 'Sampling temperature (0 = deterministic, 1 = max creativity).' })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  temperature?: number;
}
