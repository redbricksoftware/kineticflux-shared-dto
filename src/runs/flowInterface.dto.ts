import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEnum, IsOptional, IsString, Matches, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlowIoTypeENUM } from '../shared/enums/flowIo.enum.js';

/** One declared input or output field of a flow's typed interface. */
export class FlowIoFieldDTO {
  @ApiProperty({ description: 'Field key. Letter-first; becomes a JSON/tool-arg key.', example: 'userName' })
  @Matches(/^[A-Za-z][A-Za-z0-9_]*$/, { message: 'name must be letter-first alphanumeric/underscore' })
  name!: string;

  @ApiProperty({ enum: FlowIoTypeENUM, enumName: 'FlowIoTypeENUM' })
  @IsEnum(FlowIoTypeENUM)
  type!: FlowIoTypeENUM;

  @ApiProperty({ description: 'Whether the caller must supply this field.' })
  @IsBoolean()
  required!: boolean;

  @ApiPropertyOptional({ description: 'Human/agent-facing description of the field.' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({ description: 'Default applied when an optional field is omitted.' })
  @IsOptional()
  default?: unknown;

  @ApiPropertyOptional({ type: [String], description: 'Allowed values when type === ENUM.' })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  enumValues?: string[];
}

/** A flow version's typed I/O signature, derived from its FlowInputTrigger. */
export class FlowInterfaceDTO {
  @ApiProperty({ type: [FlowIoFieldDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FlowIoFieldDTO)
  inputs!: FlowIoFieldDTO[];

  @ApiProperty({ type: [FlowIoFieldDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => FlowIoFieldDTO)
  outputs!: FlowIoFieldDTO[];

  @ApiProperty({ description: 'Canonical-JSON sha256 over (inputs,outputs) sorted by name — for later drift detection.' })
  @IsString()
  hash!: string;

  @ApiProperty({ description: 'True iff the version graph contains a FlowInputTrigger.' })
  @IsBoolean()
  callable!: boolean;
}
