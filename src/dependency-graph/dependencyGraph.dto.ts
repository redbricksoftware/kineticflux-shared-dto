import { ApiProperty } from '@nestjs/swagger';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum.js';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum.js';
import { FlowDependencyEdge } from './flowDependencyEdge.entity.js';

export class GraphNodeDTO {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' }) type!: NodeTypeENUM;
  @ApiProperty({ type: String, nullable: true, description: 'Display name resolved from the source entity table (Flow.name, ConnectorInstance.name, SecretRef.name). Null if the entity was deleted but edges still exist.' })
  name!: string | null;
}

export class EdgesWithNamesDTO {
  @ApiProperty({ type: [FlowDependencyEdge] })
  edges!: FlowDependencyEdge[];

  @ApiProperty({
    type: 'object',
    additionalProperties: { type: 'string', nullable: true },
    description: 'Map of node id → display name covering every distinct source/target id in `edges`. Null when the entity was deleted but edges still exist.',
  })
  nodeNames!: Record<string, string | null>;
}

export class GraphEdgeDTO {
  @ApiProperty({ type: String }) id!: string;
  @ApiProperty({ type: String }) source!: string;
  @ApiProperty({ type: String }) target!: string;
  @ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM' }) kind!: EdgeKindENUM;
}

export class AtlasPageDTO {
  @ApiProperty({ type: [GraphNodeDTO] }) nodes!: GraphNodeDTO[];
  @ApiProperty({ type: [GraphEdgeDTO] }) edges!: GraphEdgeDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}

export class ReconcileResultDTO {
  @ApiProperty() flowsScanned!: number;
  @ApiProperty() edgesAdded!: number;
  @ApiProperty() edgesRemoved!: number;
  @ApiProperty() driftDetected!: boolean;
}

export class DependentFlowDTO {
  @ApiProperty({ type: String, format: 'uuid' }) flowId!: string;
  @ApiProperty({ type: String }) vertexId!: string;
  @ApiProperty({ type: String }) componentName!: string;
  @ApiProperty({ type: String }) inputName!: string;
}
