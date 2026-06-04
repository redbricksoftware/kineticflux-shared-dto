import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, IsArray } from 'class-validator';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';

export const GRAPH_PAYLOAD_MAX_NODES = 500;
export const GRAPH_PAYLOAD_MAX_EDGES = 1000;

export class GraphPayloadDTO {
  @ApiProperty({ type: 'array', items: { type: 'object' }, maxItems: GRAPH_PAYLOAD_MAX_NODES })
  @IsArray()
  @ArrayMaxSize(GRAPH_PAYLOAD_MAX_NODES)
  nodes!: FlowNode[];

  @ApiProperty({ type: 'array', items: { type: 'object' }, maxItems: GRAPH_PAYLOAD_MAX_EDGES })
  @IsArray()
  @ArrayMaxSize(GRAPH_PAYLOAD_MAX_EDGES)
  edges!: FlowEdge[];
}
