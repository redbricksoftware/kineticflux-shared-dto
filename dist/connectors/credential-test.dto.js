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
exports.CredentialTestResponseDTO = exports.CredentialTestRequestDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const enums_1 = require("../shared/enums");
class CredentialTestRequestDTO {
    fields;
}
exports.CredentialTestRequestDTO = CredentialTestRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Field values keyed by CredentialFieldDTO.key. SECRET-typed fields travel over TLS only. ' +
            'Value type is unknown because the schema permits both string-typed fields (text/url/password/pem/file/select) ' +
            'and number-typed fields (e.g. sftp.port) — the modal coerces each to its primitive at the boundary. ' +
            'Strict per-field shape validation runs in CredentialTestController against the vendor schema.',
    }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CredentialTestRequestDTO.prototype, "fields", void 0);
class CredentialTestResponseDTO {
    status;
    durationMs;
    reason;
}
exports.CredentialTestResponseDTO = CredentialTestResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.CredentialTestStatusENUM }),
    (0, class_validator_1.IsEnum)(enums_1.CredentialTestStatusENUM),
    __metadata("design:type", String)
], CredentialTestResponseDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CredentialTestResponseDTO.prototype, "durationMs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CredentialTestResponseDTO.prototype, "reason", void 0);
