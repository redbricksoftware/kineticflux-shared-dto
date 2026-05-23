import { ApiProperty } from '@nestjs/swagger';
import { EdgeKindENUM } from '../shared/enums/edgeKind.enum';
import { NodeTypeENUM } from '../shared/enums/nodeType.enum';

export class GraphNodeDTO {
  @ApiProperty({ type: String }) id: string;
  @ApiProperty({ enum: NodeTypeENUM, enumName: 'NodeTypeENUM' }) type: NodeTypeENUM;
}

export class GraphEdgeDTO {
  @ApiProperty({ type: String }) id: string;
  @ApiProperty({ type: String }) source: string;
  @ApiProperty({ type: String }) target: string;
  @ApiProperty({ enum: EdgeKindENUM, enumName: 'EdgeKindENUM' }) kind: EdgeKindENUM;
}

export class AtlasPageDTO {
  @ApiProperty({ type: [GraphNodeDTO] }) nodes: GraphNodeDTO[];
  @ApiProperty({ type: [GraphEdgeDTO] }) edges: GraphEdgeDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor: string | null;
}

export class ReconcileResultDTO {
  @ApiProperty() flowsScanned: number;
  @ApiProperty() edgesAdded: number;
  @ApiProperty() edgesRemoved: number;
  @ApiProperty() driftDetected: boolean;
}

export class DependentFlowDTO {
  @ApiProperty({ type: String, format: 'uuid' }) flowId: string;
  @ApiProperty({ type: String }) vertexId: string;
  @ApiProperty({ type: String }) componentName: string;
  @ApiProperty({ type: String }) inputName: string;
}
