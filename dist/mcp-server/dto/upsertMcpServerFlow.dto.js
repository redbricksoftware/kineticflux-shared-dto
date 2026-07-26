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
import { IsBoolean, IsEnum, IsOptional, IsString, Matches, MaxLength, ValidateIf } from 'class-validator';
import { McpServerFlowKindENUM } from '../../shared/enums/mcpServerFlow.enum.js';
import { MCP_DESCRIPTION_MAX_LENGTH } from '../mcpServer.constants.js';
import { MCP_TOOL_NAME_REGEX } from '../mcpServerFlow.constants.js';
export class UpsertMcpServerFlowDTO {
    kind;
    toolName;
    toolDescription;
    enabled;
}
__decorate([
    ApiProperty({ enum: McpServerFlowKindENUM }),
    IsEnum(McpServerFlowKindENUM),
    __metadata("design:type", String)
], UpsertMcpServerFlowDTO.prototype, "kind", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, description: 'Override; NULL = default.' }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(64),
    Matches(MCP_TOOL_NAME_REGEX, { message: 'toolName must match ^[a-z][a-z0-9_]*$' }),
    __metadata("design:type", Object)
], UpsertMcpServerFlowDTO.prototype, "toolName", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, maxLength: MCP_DESCRIPTION_MAX_LENGTH }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(MCP_DESCRIPTION_MAX_LENGTH),
    __metadata("design:type", Object)
], UpsertMcpServerFlowDTO.prototype, "toolDescription", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpsertMcpServerFlowDTO.prototype, "enabled", void 0);
