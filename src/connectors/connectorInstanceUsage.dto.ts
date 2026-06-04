import { ApiProperty } from '@nestjs/swagger';

export class ConnectorInstanceUsageFlowDTO {
  @ApiProperty({
    description: 'Flow id referencing this connector instance.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  flowId!: string;

  @ApiProperty({
    description: 'Display name of the flow at the time of the usage query.',
    example: 'Daily report exports',
    type: String,
  })
  flowName!: string;

  @ApiProperty({
    description: 'Vertex display names within the flow that reference this connector instance.',
    type: [String],
    example: ['Compress and upload', 'Generate signed URL'],
  })
  vertexNames!: string[];
}

export class ConnectorInstanceUsageDTO {
  @ApiProperty({
    description: 'Connector instance the usage entry describes.',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  connectorInstanceId!: string;

  @ApiProperty({
    description: 'Number of distinct flows referencing this instance (across draft + published versions).',
    type: Number,
    example: 3,
  })
  flowCount!: number;

  @ApiProperty({
    description: 'Per-flow detail. Empty array when flowCount is 0.',
    type: [ConnectorInstanceUsageFlowDTO],
  })
  flows!: ConnectorInstanceUsageFlowDTO[];
}
