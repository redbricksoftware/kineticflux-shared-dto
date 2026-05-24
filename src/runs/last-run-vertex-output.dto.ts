import { ApiProperty } from '@nestjs/swagger';

export class LastRunVertexOutputDTO {
  @ApiProperty({ description: 'Outputs object from the most-recent successful run, or null.', type: Object, nullable: true })
  outputJson: unknown | null;

  @ApiProperty({ nullable: true, description: 'FlowRun ID, or null when no successful run exists.' })
  runId: string | null;

  @ApiProperty({ nullable: true, description: 'ISO timestamp of run completion, or null.' })
  runEndedAt: string | null;
}
