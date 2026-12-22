// shared-dto/src/components/data-mapper/transform-step.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Equals, IsEnum, IsObject, IsOptional, IsString, MaxLength } from 'class-validator';
import { BuiltinOpENUM } from './builtin-op.enum.js';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';

export type TransformStepDTO = TransformStepBuiltinDTO | TransformStepJsDTO;

export class TransformStepBuiltinDTO {
  @ApiProperty({ enum: ['builtin'] })
  @Equals('builtin')
  kind!: 'builtin';

  @ApiProperty({ enum: BuiltinOpENUM, enumName: 'BuiltinOpENUM' })
  @IsEnum(BuiltinOpENUM)
  op!: BuiltinOpENUM;

  /**
   * Op-specific args. Validated by the runtime against the op's expected
   * args shape; invalid args fail at save time AND at run time.
   *
   * Examples:
   *  - IF_BLANK: { replacement: string }
   *  - DEFAULT: { value: unknown }
   *  - PARSE_DATE: { format?: string }
   *  - FORMAT_DATE: { format: string }
   *  - REGEX_REPLACE: { pattern: string; flags?: string; replacement: string }
   *  - TRIM, LOWERCASE, UPPERCASE, PARSE_NUMBER: no args
   */
  @ApiPropertyOptional({ type: 'object', additionalProperties: true })
  @IsOptional()
  @IsObject()
  @MaxJsonSize(8 * 1024)
  args?: Record<string, unknown>;
}

export class TransformStepJsDTO {
  @ApiProperty({ enum: ['js'] })
  @Equals('js')
  kind!: 'js';

  /** Single-expression JavaScript body. Must `return` a value. Bindings: `value`, `$source`. */
  @ApiProperty({ description: 'JS expression body. Bindings: value, $source. Capped at 10000 chars.', type: String, maxLength: 10_000 })
  @IsString()
  // Same limit as the runner's JS sandbox (JS_TRANSFORM_SOURCE_MAX).
  @MaxLength(10_000)
  source!: string;
}
