"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateAgentDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateAgentDto {
    name;
    description;
    egressIpAllowlist;
}
exports.CreateAgentDto = CreateAgentDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(120),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateAgentDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", String)
], CreateAgentDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(20),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.ValidateBy)({
        name: 'isCidrList',
        validator: {
            validate: (value) => {
                if (!Array.isArray(value))
                    return false;
                const ipaddr = require('ipaddr.js');
                return value.every((v) => {
                    if (typeof v !== 'string')
                        return false;
                    try {
                        ipaddr.parseCIDR(v);
                        return true;
                    }
                    catch {
                        return false;
                    }
                });
            },
            defaultMessage: () => 'each entry must be a CIDR (e.g., 10.0.0.0/8)',
        },
    }),
    (0, swagger_1.ApiPropertyOptional)({ type: [String], description: 'CIDR list. Empty/omitted = any IP.' }),
    __metadata("design:type", Array)
], CreateAgentDto.prototype, "egressIpAllowlist", void 0);
