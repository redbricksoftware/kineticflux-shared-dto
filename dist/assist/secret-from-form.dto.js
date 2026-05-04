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
exports.SecretFromFormDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class SecretFromFormDTO {
    messageId;
    callId;
    fieldName;
    secretValue;
    displayName;
}
exports.SecretFromFormDTO = SecretFromFormDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUUID)(),
    (0, swagger_1.ApiProperty)({ description: 'AssistMessage row that owns the form-prompt block' }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "messageId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUUID)(),
    (0, swagger_1.ApiProperty)({ description: 'callId from the form-prompt' }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "callId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({ description: 'Field name within the form descriptor' }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "fieldName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64000),
    (0, swagger_1.ApiProperty)({ description: 'Plaintext secret value. Encrypted server-side; never logged or returned.' }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "secretValue", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({ required: false, description: 'Optional human label shown in SecretRef UI' }),
    __metadata("design:type", String)
], SecretFromFormDTO.prototype, "displayName", void 0);
