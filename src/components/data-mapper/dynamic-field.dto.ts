// shared-dto/src/components/data-mapper/dynamic-field.dto.ts

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  Equals,
  IsArray,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { FIELD_REF_REGEX, FIELD_REF_REGEX_MESSAGE, SCOPE_REGEX, SCOPE_REGEX_MESSAGE } from './field-mapping.dto.js';

// ---------------------------------------------------------------------------
// Template token types
// ---------------------------------------------------------------------------

export class TemplateTokenLiteralDTO {
  @ApiProperty({ enum: ['literal'] })
  @Equals('literal')
  kind!: 'literal';

  @ApiProperty({ maxLength: 4096 })
  @IsString()
  @MaxLength(4096)
  value!: string;
}

export class TemplateTokenFieldRefDTO {
  @ApiProperty({ enum: ['fieldRef'] })
  @Equals('fieldRef')
  kind!: 'fieldRef';

  @ApiProperty({ maxLength: 512 })
  @IsString()
  @MaxLength(512)
  @Matches(FIELD_REF_REGEX, { message: `path ${FIELD_REF_REGEX_MESSAGE}` })
  path!: string;
}

/** Discriminated union of template token shapes. */
export type TemplateTokenDTO = TemplateTokenLiteralDTO | TemplateTokenFieldRefDTO;

// ---------------------------------------------------------------------------
// LLM field config
// ---------------------------------------------------------------------------

export class LlmFieldConfigDTO {
  @ApiProperty({ maxLength: 8192 })
  @IsString()
  @MaxLength(8192)
  prompt!: string;

  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  @Matches(FIELD_REF_REGEX, { each: true, message: `each binding ${FIELD_REF_REGEX_MESSAGE}` })
  bindings!: string[];

  /** @deprecated Has no effect: the model is that of the connected step. Accepted because saved flows hold it. (shared-dto-003-06) */
  @ApiPropertyOptional({ maxLength: 128, deprecated: true })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  model?: string;

  @ApiPropertyOptional({ minimum: 0, maximum: 1 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  temperature?: number;
}

// ---------------------------------------------------------------------------
// Dynamic field sub-configs
// ---------------------------------------------------------------------------

export class DynamicFieldTemplateConfigDTO {
  @ApiProperty({
    description: 'Ordered token list (literals + field refs). Each element is discriminated by `kind`: "literal" (TemplateTokenLiteralDTO) or "fieldRef" (TemplateTokenFieldRefDTO).',
    type: 'array',
    items: {
      oneOf: [
        { $ref: '#/components/schemas/TemplateTokenLiteralDTO' },
        { $ref: '#/components/schemas/TemplateTokenFieldRefDTO' },
      ],
      discriminator: { propertyName: 'kind' },
    },
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => Object, {
    discriminator: {
      property: 'kind',
      subTypes: [
        { name: 'literal', value: TemplateTokenLiteralDTO },
        { name: 'fieldRef', value: TemplateTokenFieldRefDTO },
      ],
    },
    keepDiscriminatorProperty: true,
  })
  tokens!: TemplateTokenDTO[];
}

export class DynamicFieldJsConfigDTO {
  @ApiProperty({ maxLength: 4096, description: 'Single-expression JS body. Bindings: $source, $fields.' })
  @IsString()
  @MaxLength(4096)
  source!: string;
}

// ---------------------------------------------------------------------------
// DynamicFieldDTO
// ---------------------------------------------------------------------------

export class DynamicFieldDTO {
  /** Stable client-generated identifier. */
  @ApiProperty()
  @IsString()
  id!: string;

  @ApiProperty({ maxLength: 128 })
  @IsString()
  @MaxLength(128)
  name!: string;

  /** JSONPath scope under which this field is evaluated. '$' = root, '$.items[]' = each element of an array. */
  @ApiProperty({ maxLength: 256 })
  @IsString()
  @MaxLength(256)
  @Matches(SCOPE_REGEX, { message: `scope ${SCOPE_REGEX_MESSAGE}` })
  scope!: string;

  @ApiProperty({ enum: ['string', 'number', 'boolean'] })
  @IsIn(['string', 'number', 'boolean'])
  outputType!: 'string' | 'number' | 'boolean';

  @ApiProperty({ enum: ['template', 'js', 'llm'] })
  @IsIn(['template', 'js', 'llm'])
  kind!: 'template' | 'js' | 'llm';

  @ApiPropertyOptional({ type: () => DynamicFieldTemplateConfigDTO })
  @ValidateIf((o: DynamicFieldDTO) => o.kind === 'template')
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => DynamicFieldTemplateConfigDTO)
  template?: DynamicFieldTemplateConfigDTO;

  @ApiPropertyOptional({ type: () => DynamicFieldJsConfigDTO })
  @ValidateIf((o: DynamicFieldDTO) => o.kind === 'js')
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => DynamicFieldJsConfigDTO)
  js?: DynamicFieldJsConfigDTO;

  @ApiPropertyOptional({ type: () => LlmFieldConfigDTO })
  @ValidateIf((o: DynamicFieldDTO) => o.kind === 'llm')
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => LlmFieldConfigDTO)
  llm?: LlmFieldConfigDTO;
}
