var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { ArrayMaxSize, IsArray } from 'class-validator';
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
    nodes;
    edges;
}
__decorate([
    ApiProperty({ type: 'array', items: { type: 'object' }, maxItems: GRAPH_PAYLOAD_MAX_NODES }),
    IsArray(),
    ArrayMaxSize(GRAPH_PAYLOAD_MAX_NODES),
    __metadata("design:type", Array)
], GraphPayloadDTO.prototype, "nodes", void 0);
__decorate([
    ApiProperty({ type: 'array', items: { type: 'object' }, maxItems: GRAPH_PAYLOAD_MAX_EDGES }),
    IsArray(),
    ArrayMaxSize(GRAPH_PAYLOAD_MAX_EDGES),
    __metadata("design:type", Array)
], GraphPayloadDTO.prototype, "edges", void 0);
