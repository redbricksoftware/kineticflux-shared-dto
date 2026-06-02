var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, MaxLength, MinLength, IsArray, ArrayMaxSize, ValidateBy } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import ipaddr from 'ipaddr.js';
export class CreateAgentDto {
    name;
    description;
    egressIpAllowlist;
}
__decorate([
    IsString(),
    MinLength(1),
    MaxLength(120),
    ApiProperty(),
    __metadata("design:type", String)
], CreateAgentDto.prototype, "name", void 0);
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(500),
    ApiPropertyOptional(),
    __metadata("design:type", String)
], CreateAgentDto.prototype, "description", void 0);
__decorate([
    IsOptional(),
    IsArray(),
    ArrayMaxSize(20),
    IsString({ each: true }),
    ValidateBy({
        name: 'isCidrList',
        validator: {
            validate: (value) => {
                if (!Array.isArray(value))
                    return false;
                return value.every((v) => {
                    if (typeof v !== 'string')
                        return false;
                    try {
                        // Reject a /0 prefix — it matches every address, making the
                        // egress allowlist a no-op.
                        const [, prefix] = ipaddr.parseCIDR(v);
                        return prefix > 0;
                    }
                    catch {
                        return false;
                    }
                });
            },
            defaultMessage: () => 'each entry must be a CIDR with a non-zero prefix (e.g., 10.0.0.0/8)',
        },
    }),
    ApiPropertyOptional({ type: [String], description: 'CIDR list. Empty/omitted = any IP.' }),
    __metadata("design:type", Array)
], CreateAgentDto.prototype, "egressIpAllowlist", void 0);
/**
 * Patch DTO for an existing agent. All fields from CreateAgentDto are optional;
 * identity is the agent's server-assigned UUID (path param), not any DTO field.
 */
export class UpdateAgentDto extends PartialType(CreateAgentDto) {
}
