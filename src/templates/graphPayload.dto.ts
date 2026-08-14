import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, IsArray } from 'class-validator';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';

export const GRAPH_PAYLOAD_MAX_NODES = 500;
export const GRAPH_PAYLOAD_MAX_EDGES = 1000;

/**
 * Whole-graph serialized-JSON ceiling, shared by every graph-bearing DTO
 * (flow `data`, template `graph`). Aligned to svc's GLOBAL_JSON_BODY_LIMIT
 * ('1mb'): those routes are NOT in WEBHOOK_INGRESS_PREFIXES, so a >1 MB body
 * 413s at the express parser BEFORE class-validator runs — any higher value
 * here is dead and would only advertise a ceiling that can never be honored.
 * Single source of truth so flow and template caps stay in lockstep; lives in
 * this shared leaf (imported as a value by both flow.entity and template.entity)
 * to avoid a runtime import cycle. flow.entity re-exports it for back-compat.
 */
export const GRAPH_PAYLOAD_MAX_JSON_BYTES = 1 * 1024 * 1024;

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
