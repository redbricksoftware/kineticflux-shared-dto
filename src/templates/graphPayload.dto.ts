import { ApiProperty } from '@nestjs/swagger';
import { IsArray } from 'class-validator';
import type { FlowEdge, FlowNode } from '../runs/flow.entity';

export class GraphPayloadDTO {
  @ApiProperty({ type: 'array', items: { type: 'object' } })
  @IsArray()
  nodes: FlowNode[];

  @ApiProperty({ type: 'array', items: { type: 'object' } })
  @IsArray()
  edges: FlowEdge[];
}
