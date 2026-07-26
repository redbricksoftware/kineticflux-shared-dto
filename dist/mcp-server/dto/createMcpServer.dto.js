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
import { IsEnum, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, registerDecorator } from 'class-validator';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { MCP_DESCRIPTION_MAX_LENGTH, MCP_SERVER_RESERVED_SLUGS, MCP_SERVER_SLUG_REGEX } from '../mcpServer.constants.js';
const RESERVED = [...MCP_SERVER_RESERVED_SLUGS];
function IsNotReservedSlug(opts) {
    return function (object, propertyName) {
        registerDecorator({
            name: 'isNotReservedSlug',
            target: object.constructor,
            propertyName,
            options: opts,
            validator: {
                validate: (v) => typeof v !== 'string' || !RESERVED.includes(v),
                defaultMessage: () => `slug must not be one of: ${RESERVED.join(', ')}`,
            },
        });
    };
}
export class CreateMcpServerDTO {
    name;
    slug;
    description;
    mode;
    syncTimeoutMs;
}
__decorate([
    ApiProperty({ maxLength: 120 }),
    IsString(),
    MaxLength(120),
    __metadata("design:type", String)
], CreateMcpServerDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Server-suggested from name when omitted.' }),
    IsOptional(),
    IsString(),
    Matches(MCP_SERVER_SLUG_REGEX, { message: 'slug must match ^[a-z][a-z0-9-]{1,63}$' }),
    IsNotReservedSlug(),
    __metadata("design:type", String)
], CreateMcpServerDTO.prototype, "slug", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: MCP_DESCRIPTION_MAX_LENGTH }),
    IsOptional(),
    IsString(),
    MaxLength(MCP_DESCRIPTION_MAX_LENGTH),
    __metadata("design:type", String)
], CreateMcpServerDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ enum: McpServerModeENUM }),
    IsOptional(),
    IsEnum(McpServerModeENUM),
    __metadata("design:type", String)
], CreateMcpServerDTO.prototype, "mode", void 0);
__decorate([
    ApiPropertyOptional({ minimum: 1000, maximum: 120000 }),
    IsOptional(),
    IsInt(),
    Min(1000),
    Max(120000),
    __metadata("design:type", Number)
], CreateMcpServerDTO.prototype, "syncTimeoutMs", void 0);
