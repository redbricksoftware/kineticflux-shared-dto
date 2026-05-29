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
