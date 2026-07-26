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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, UpdateDateColumn } from 'typeorm';
import { Flow } from '../runs/flow.entity.js';
import { McpServer } from './mcpServer.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
/**
 * Sticky auto-assigned MCP tool name for one (server, flow) pairing.
 *
 * WHY A SEPARATE TABLE FROM `mcp_server_flows`: that table carries MEMBERSHIP
 * (INCLUDE/EXCLUDE + `enabled`) and the admin's explicit `toolName` OVERRIDE.
 * A name reservation is neither — it must exist for flows that have no
 * membership row at all (every ALL_EXCEPT-mode candidate), and materialising
 * rows there to hold a name would silently make those flows members the moment
 * the server flipped to SELECTED mode, and would surface them as "assigned" in
 * the admin flow picker. Reservations therefore live on their own.
 *
 * WHY IT EXISTS AT ALL: without persistence the toolset builder assigns de-dup
 * suffixes positionally, so a flow re-entering the toolset (fixed + republished,
 * un-excluded) can RESHUFFLE the names already handed to MCP clients. Once a
 * name is reserved here it never shifts because of another flow's membership
 * change. Reservations are held even while the flow is currently ineligible,
 * precisely so the name is still waiting when it comes back.
 *
 * Lifecycle: written lazily by `McpServerToolsetService.resolveToolset` the
 * first time a flow resolves to a name on this server, deleted when the admin
 * sets an explicit `toolName` override (the override becomes the stable name),
 * and CASCADE-removed with either the server or the flow.
 */
let McpServerToolName = class McpServerToolName {
    mcpServerToolNameId;
    mcpServerId;
    mcpServer;
    flowId;
    flow;
    toolName;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty(),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], McpServerToolName.prototype, "mcpServerToolNameId", void 0);
__decorate([
    ApiProperty(),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], McpServerToolName.prototype, "mcpServerId", void 0);
__decorate([
    ManyToOne(() => McpServer, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'mcpServerId', referencedColumnName: 'mcpServerId' }),
    __metadata("design:type", Object)
], McpServerToolName.prototype, "mcpServer", void 0);
__decorate([
    ApiProperty(),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], McpServerToolName.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], McpServerToolName.prototype, "flow", void 0);
__decorate([
    ApiProperty({ description: 'The auto-assigned tool name this flow keeps on this server. NOT NULL — a row exists only once a name is assigned.' }),
    Column({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], McpServerToolName.prototype, "toolName", void 0);
__decorate([
    ApiProperty(),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], McpServerToolName.prototype, "createdAt", void 0);
__decorate([
    ApiProperty(),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], McpServerToolName.prototype, "updatedAt", void 0);
McpServerToolName = __decorate([
    Index(['mcpServerId', 'flowId'], { unique: true }),
    Index(['mcpServerId', 'toolName'], { unique: true }),
    Entity('mcp_server_tool_names')
], McpServerToolName);
export { McpServerToolName };
