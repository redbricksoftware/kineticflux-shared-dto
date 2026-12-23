import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class PartialRunPreviewRequestDTO {
  @ApiProperty({
    description: 'Vertex id to preview the partial-run reuse plan for',
    example: 'http-request-1',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  targetVertexId!: string;
}

export class PartialRunPreviewResponseDTO {
  @ApiProperty({
    type: [String],
    description: 'Vertex IDs whose outputs can be reused from prior runs (config-hash match)',
    example: ['fetch-user-1', 'transform-1'],
  })
  reusable!: string[];

  @ApiProperty({
    type: [String],
    description: 'Vertex IDs that must re-execute because their config changed or no prior run exists',
    example: ['http-request-1'],
  })
  mustReExecute!: string[];

  @ApiPropertyOptional({
    type: String,
    format: 'date-time',
    description: 'enqueuedAt of the most recent run that contributed cached outputs; absent if no prior run is reusable',
    example: '2026-05-09T12:00:00.000Z',
  })
  lastRunAt?: string;

  @ApiPropertyOptional({
    type: [String],
    description: 'Steps whose saved output has a secret taken out, although a step that would run needs it. Not empty: a run that reuses outputs is refused with PARTIAL_RUN_NEEDS_MASKED_OUTPUT.',
    example: [],
  })
  needsMaskedOutputs?: string[];
}
