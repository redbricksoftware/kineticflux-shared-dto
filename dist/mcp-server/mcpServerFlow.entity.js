var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, UpdateDateColumn } from 'typeorm';
import { Flow } from '../runs/flow.entity.js';
import { McpServer } from './mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { McpServerFlowKindENUM } from '../shared/enums/mcpServerFlow.enum.js';
let McpServerFlow = class McpServerFlow {
    mcpServerFlowId;
    mcpServerId;
    mcpServer;
    flowId;
    flow;
    kind;
    toolName;
    toolDescription;
    enabled;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty(),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], McpServerFlow.prototype, "mcpServerFlowId", void 0);
__decorate([
    ApiProperty(),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], McpServerFlow.prototype, "mcpServerId", void 0);
__decorate([
    ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], McpServerFlow.prototype, "mcpServer", void 0);
__decorate([
    ApiProperty(),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], McpServerFlow.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], McpServerFlow.prototype, "flow", void 0);
__decorate([
    ApiProperty({ enum: McpServerFlowKindENUM }),
    Column({ type: 'enum', enum: McpServerFlowKindENUM, enumName: 'mcp_server_flow_kind_enum' }),
    __metadata("design:type", String)
], McpServerFlow.prototype, "kind", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Override tool name; NULL = default (slugified flow name at read time).' }),
    Column({ type: 'varchar', length: 64, nullable: true }),
    __metadata("design:type", Object)
], McpServerFlow.prototype, "toolName", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Override tool description; NULL = default (flow description).' }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], McpServerFlow.prototype, "toolDescription", void 0);
__decorate([
    ApiProperty(),
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], McpServerFlow.prototype, "enabled", void 0);
__decorate([
    ApiProperty(),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], McpServerFlow.prototype, "createdAt", void 0);
__decorate([
    ApiProperty(),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], McpServerFlow.prototype, "updatedAt", void 0);
McpServerFlow = __decorate([
    Index(['mcpServerId', 'flowId'], { unique: true })
    // Partial-unique (mcpServerId, toolName) WHERE toolName IS NOT NULL is created in the svc migration
    // (TypeORM cannot express a partial unique index portably here).
    ,
    Index(['mcpServerId', 'toolName']),
    Entity('mcp_server_flows')
], McpServerFlow);
export { McpServerFlow };
