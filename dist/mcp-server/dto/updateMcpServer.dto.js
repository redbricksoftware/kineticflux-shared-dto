var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { MCP_DESCRIPTION_MAX_LENGTH, MCP_SERVER_SLUG_REGEX } from '../mcpServer.constants.js';
export class UpdateMcpServerDTO {
    name;
    description;
    mode;
    syncTimeoutMs;
    isEnabled;
    slug;
    confirmBreakingSlugChange;
}
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], UpdateMcpServerDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, maxLength: MCP_DESCRIPTION_MAX_LENGTH }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(MCP_DESCRIPTION_MAX_LENGTH),
    __metadata("design:type", Object)
], UpdateMcpServerDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ enum: McpServerModeENUM }),
    IsOptional(),
    IsEnum(McpServerModeENUM),
    __metadata("design:type", String)
], UpdateMcpServerDTO.prototype, "mode", void 0);
__decorate([
    ApiPropertyOptional({ minimum: 1000, maximum: 120000 }),
    IsOptional(),
    IsInt(),
    Min(1000),
    Max(120000),
    __metadata("design:type", Number)
], UpdateMcpServerDTO.prototype, "syncTimeoutMs", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateMcpServerDTO.prototype, "isEnabled", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Rename the canonical URL (breaks existing connections).' }),
    IsOptional(),
    IsString(),
    Matches(MCP_SERVER_SLUG_REGEX),
    __metadata("design:type", String)
], UpdateMcpServerDTO.prototype, "slug", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Required true when changing slug.' }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateMcpServerDTO.prototype, "confirmBreakingSlugChange", void 0);
