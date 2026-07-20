import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Min, ValidateIf } from 'class-validator';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';

export class CreateVertexPayloadDTO {
  @ApiProperty({ description: 'Author-assigned vertex ID from flow DAG', example: 'slack-post-1' })
  @IsString()
  @IsNotEmpty()
  vertexId!: string;

  @ApiProperty({
    description: 'Loop iteration index; null for non-loop vertices.',
    example: 0,
    nullable: true,
    type: Number,
  })
  @ValidateIf((o) => o.iterationIndex !== null)
  @IsInt()
  @Min(0)
  iterationIndex!: number | null;

  @ApiPropertyOptional({ description: 'Resolved inputs passed to component.build(), post-Layer-3 redaction', type: Object })
  @IsOptional()
  @IsObject()
  @MaxJsonSize(512 * 1024)
  inputPayload?: Record<string, unknown> | null;

  @ApiPropertyOptional({ description: 'Outputs returned by component.build(), post-stripHandleOutputs', type: Object })
  @IsOptional()
  @IsObject()
  @MaxJsonSize(512 * 1024)
  outputPayload?: Record<string, unknown> | null;
}
