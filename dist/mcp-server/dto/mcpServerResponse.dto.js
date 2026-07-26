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
import { McpServerFlowKindENUM } from '../../shared/enums/mcpServerFlow.enum.js';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { MCP_FLOW_INELIGIBILITY_REASONS } from '../mcpServerFlow.constants.js';
/** Read-side preview of a single tool exposed by an MCP server (one per attached, enabled flow). */
export class McpServerToolPreviewDTO {
    toolName;
    description;
    flowId;
    flowName;
    inputFields;
}
__decorate([
    ApiProperty({ description: 'Tool name as it will be presented to MCP clients.', example: 'get_worker' }),
    __metadata("design:type", String)
], McpServerToolPreviewDTO.prototype, "toolName", void 0);
__decorate([
    ApiProperty({ description: 'Tool description as it will be presented to MCP clients.' }),
    __metadata("design:type", String)
], McpServerToolPreviewDTO.prototype, "description", void 0);
__decorate([
    ApiProperty({ description: 'Backing flow id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], McpServerToolPreviewDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Backing flow display name.' }),
    __metadata("design:type", String)
], McpServerToolPreviewDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({ description: 'Input field names exposed as the tool call schema.', type: [String] }),
    __metadata("design:type", Array)
], McpServerToolPreviewDTO.prototype, "inputFields", void 0);
/** Assignment details for a flow that is (or could be) attached to an MCP server. */
export class McpServerFlowAssignmentDTO {
    kind;
    toolName;
    toolDescription;
    enabled;
}
__decorate([
    ApiProperty({ enum: McpServerFlowKindENUM }),
    __metadata("design:type", String)
], McpServerFlowAssignmentDTO.prototype, "kind", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, description: 'Override; NULL = default.' }),
    __metadata("design:type", Object)
], McpServerFlowAssignmentDTO.prototype, "toolName", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    __metadata("design:type", Object)
], McpServerFlowAssignmentDTO.prototype, "toolDescription", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], McpServerFlowAssignmentDTO.prototype, "enabled", void 0);
/** A single org flow evaluated for MCP-server eligibility (used by the flow-picker UI). */
export class EligibleFlowDTO {
    flowId;
    flowName;
    eligible;
    reason;
    reasonDetail;
    assignment;
}
__decorate([
    ApiProperty({ description: 'Flow id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], EligibleFlowDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Flow display name.' }),
    __metadata("design:type", String)
], EligibleFlowDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({ description: 'Whether this flow can be exposed as an MCP tool.' }),
    __metadata("design:type", Boolean)
], EligibleFlowDTO.prototype, "eligible", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Present when eligible is false — why this flow cannot be exposed.',
        enum: MCP_FLOW_INELIGIBILITY_REASONS,
    }),
    __metadata("design:type", String)
], EligibleFlowDTO.prototype, "reason", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Human-readable detail for the reason — currently only populated for SCHEMA_UNDERIVABLE, where it names the offending field and why its type could not be derived. Safe to surface to org admins: it echoes the flow author's own field names, never platform internals.",
    }),
    __metadata("design:type", String)
], EligibleFlowDTO.prototype, "reasonDetail", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Present when this flow is already attached to the server.', type: () => McpServerFlowAssignmentDTO }),
    __metadata("design:type", McpServerFlowAssignmentDTO)
], EligibleFlowDTO.prototype, "assignment", void 0);
/** Read-side DTO for a single `McpServer` row. */
export class McpServerResponseDTO {
    mcpServerId;
    organizationId;
    name;
    slug;
    canonicalUrl;
    description;
    mode;
    syncTimeoutMs;
    isEnabled;
    toolCount;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty({ description: 'MCP server id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], McpServerResponseDTO.prototype, "mcpServerId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], McpServerResponseDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Display name.' }),
    __metadata("design:type", String)
], McpServerResponseDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({ description: 'Kebab-case URL slug, unique per organization.' }),
    __metadata("design:type", String)
], McpServerResponseDTO.prototype, "slug", void 0);
__decorate([
    ApiProperty({ description: 'Fully-qualified MCP transport URL for this server.' }),
    __metadata("design:type", String)
], McpServerResponseDTO.prototype, "canonicalUrl", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, description: 'Optional longer description.' }),
    __metadata("design:type", Object)
], McpServerResponseDTO.prototype, "description", void 0);
__decorate([
    ApiProperty({ enum: McpServerModeENUM }),
    __metadata("design:type", String)
], McpServerResponseDTO.prototype, "mode", void 0);
__decorate([
    ApiProperty({ description: 'Per-tool-call sync execution timeout, in milliseconds.' }),
    __metadata("design:type", Number)
], McpServerResponseDTO.prototype, "syncTimeoutMs", void 0);
__decorate([
    ApiProperty({ description: 'Whether this MCP server currently accepts connections.' }),
    __metadata("design:type", Boolean)
], McpServerResponseDTO.prototype, "isEnabled", void 0);
__decorate([
    ApiProperty({ description: 'Number of tools currently exposed by this server.' }),
    __metadata("design:type", Number)
], McpServerResponseDTO.prototype, "toolCount", void 0);
__decorate([
    ApiProperty({ description: 'When this MCP server was created.', type: String, format: 'date-time' }),
    __metadata("design:type", Date)
], McpServerResponseDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ description: 'When this MCP server was last updated.', type: String, format: 'date-time' }),
    __metadata("design:type", Date)
], McpServerResponseDTO.prototype, "updatedAt", void 0);
/** Read-side DTO for a single `McpClient` row (never carries the client secret). */
export class McpClientResponseDTO {
    clientId;
    clientName;
    disabledAt;
    lastUsedAt;
    createdAt;
}
__decorate([
    ApiProperty({ description: 'MCP client id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], McpClientResponseDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'Display name for this client credential.' }),
    __metadata("design:type", String)
], McpClientResponseDTO.prototype, "clientName", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, description: 'When this client credential was disabled, if ever.', type: String, format: 'date-time' }),
    __metadata("design:type", Object)
], McpClientResponseDTO.prototype, "disabledAt", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, description: 'When this client credential was last used, if ever.', type: String, format: 'date-time' }),
    __metadata("design:type", Object)
], McpClientResponseDTO.prototype, "lastUsedAt", void 0);
__decorate([
    ApiProperty({ description: 'When this client credential was created.', type: String, format: 'date-time' }),
    __metadata("design:type", Date)
], McpClientResponseDTO.prototype, "createdAt", void 0);
/** One-time reveal of a newly-minted MCP client secret. Never persisted or re-servable. */
export class McpClientSecretRevealDTO {
    clientId;
    clientSecret;
    clientName;
}
__decorate([
    ApiProperty({ description: 'MCP client id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], McpClientSecretRevealDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({ description: 'The client secret. Shown once, at creation time only.' }),
    __metadata("design:type", String)
], McpClientSecretRevealDTO.prototype, "clientSecret", void 0);
__decorate([
    ApiProperty({ description: 'Display name for this client credential.' }),
    __metadata("design:type", String)
], McpClientSecretRevealDTO.prototype, "clientName", void 0);
