import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { McpServerFlowKindENUM } from '../../shared/enums/mcpServerFlow.enum.js';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { MCP_FLOW_INELIGIBILITY_REASONS, type McpFlowIneligibilityReason } from '../mcpServerFlow.constants.js';

/** Read-side preview of a single tool exposed by an MCP server (one per attached, enabled flow). */
export class McpServerToolPreviewDTO {
  @ApiProperty({ description: 'Tool name as it will be presented to MCP clients.', example: 'get_worker' })
  toolName!: string;

  @ApiProperty({ description: 'Tool description as it will be presented to MCP clients.' })
  description!: string;

  @ApiProperty({ description: 'Backing flow id.', type: String, format: 'uuid' })
  flowId!: string;

  @ApiProperty({ description: 'Backing flow display name.' })
  flowName!: string;

  @ApiProperty({ description: 'Input field names exposed as the tool call schema.', type: [String] })
  inputFields!: string[];
}

/** Assignment details for a flow that is (or could be) attached to an MCP server. */
export class McpServerFlowAssignmentDTO {
  @ApiProperty({ enum: McpServerFlowKindENUM })
  kind!: McpServerFlowKindENUM;

  @ApiPropertyOptional({ nullable: true, description: 'Override; NULL = default.' })
  toolName!: string | null;

  @ApiPropertyOptional({ nullable: true })
  toolDescription!: string | null;

  @ApiProperty()
  enabled!: boolean;
}

/** A single org flow evaluated for MCP-server eligibility (used by the flow-picker UI). */
export class EligibleFlowDTO {
  @ApiProperty({ description: 'Flow id.', type: String, format: 'uuid' })
  flowId!: string;

  @ApiProperty({ description: 'Flow display name.' })
  flowName!: string;

  @ApiProperty({ description: 'Whether this flow can be exposed as an MCP tool.' })
  eligible!: boolean;

  @ApiPropertyOptional({
    description: 'Present when eligible is false — why this flow cannot be exposed.',
    enum: MCP_FLOW_INELIGIBILITY_REASONS,
  })
  reason?: McpFlowIneligibilityReason;

  @ApiPropertyOptional({
    description: "Human-readable detail for the reason — currently only populated for SCHEMA_UNDERIVABLE, where it names the offending field and why its type could not be derived. Safe to surface to org admins: it echoes the flow author's own field names, never platform internals.",
  })
  reasonDetail?: string;

  @ApiPropertyOptional({ description: 'Present when this flow is already attached to the server.', type: () => McpServerFlowAssignmentDTO })
  assignment?: McpServerFlowAssignmentDTO;
}

/** Read-side DTO for a single `McpServer` row. */
export class McpServerResponseDTO {
  @ApiProperty({ description: 'MCP server id.', type: String, format: 'uuid' })
  mcpServerId!: string;

  @ApiProperty({ description: 'Owning organization id.', type: String, format: 'uuid' })
  organizationId!: string;

  @ApiProperty({ description: 'Display name.' })
  name!: string;

  @ApiProperty({ description: 'Kebab-case URL slug, unique per organization.' })
  slug!: string;

  @ApiProperty({ description: 'Fully-qualified MCP transport URL for this server.' })
  canonicalUrl!: string;

  @ApiPropertyOptional({ nullable: true, description: 'Optional longer description.' })
  description!: string | null;

  @ApiProperty({ enum: McpServerModeENUM })
  mode!: McpServerModeENUM;

  @ApiProperty({ description: 'Per-tool-call sync execution timeout, in milliseconds.' })
  syncTimeoutMs!: number;

  @ApiProperty({ description: 'Whether this MCP server currently accepts connections.' })
  isEnabled!: boolean;

  @ApiProperty({ description: 'Number of tools currently exposed by this server.' })
  toolCount!: number;

  @ApiProperty({ description: 'When this MCP server was created.', type: String, format: 'date-time' })
  createdAt!: Date;

  @ApiProperty({ description: 'When this MCP server was last updated.', type: String, format: 'date-time' })
  updatedAt!: Date;
}

/** Read-side DTO for a single `McpClient` row (never carries the client secret). */
export class McpClientResponseDTO {
  @ApiProperty({ description: 'MCP client id.', type: String, format: 'uuid' })
  clientId!: string;

  @ApiProperty({ description: 'Display name for this client credential.' })
  clientName!: string;

  @ApiPropertyOptional({ nullable: true, description: 'When this client credential was disabled, if ever.', type: String, format: 'date-time' })
  disabledAt!: Date | null;

  @ApiPropertyOptional({ nullable: true, description: 'When this client credential was last used, if ever.', type: String, format: 'date-time' })
  lastUsedAt!: Date | null;

  @ApiProperty({ description: 'When this client credential was created.', type: String, format: 'date-time' })
  createdAt!: Date;
}

/** One-time reveal of a newly-minted MCP client secret. Never persisted or re-servable. */
export class McpClientSecretRevealDTO {
  @ApiProperty({ description: 'MCP client id.', type: String, format: 'uuid' })
  clientId!: string;

  @ApiProperty({ description: 'The client secret. Shown once, at creation time only.' })
  clientSecret!: string;

  @ApiProperty({ description: 'Display name for this client credential.' })
  clientName!: string;
}
