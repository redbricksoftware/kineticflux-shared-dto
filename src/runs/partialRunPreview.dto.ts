import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class PartialRunPreviewRequestDTO {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  targetVertexId: string;
}

export class PartialRunPreviewResponseDTO {
  @ApiProperty({ type: [String], description: 'Vertex IDs whose outputs can be reused from prior runs' })
  reusable: string[];

  @ApiProperty({ type: [String], description: 'Vertex IDs that must re-execute' })
  mustReExecute: string[];

  @ApiPropertyOptional({ type: String, format: 'date-time', description: 'enqueuedAt of the most recent run that contributed cached outputs' })
  lastRunAt?: string;
}
