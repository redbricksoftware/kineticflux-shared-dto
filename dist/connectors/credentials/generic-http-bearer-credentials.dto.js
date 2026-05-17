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
exports.GenericHttpBearerCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a generic_http ConnectorInstance with authType=BEARER.
 * Stored encrypted in the linked Vault SecretRef; resolved at runtime by
 * ctx.connectorInstanceResolver into { vendor: 'generic_http', authType: 'BEARER', creds: { token } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
class GenericHttpBearerCredentialsDTO {
    token;
}
exports.GenericHttpBearerCredentialsDTO = GenericHttpBearerCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Bearer token sent as `Authorization: Bearer <token>` on every request.',
        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 8192),
    __metadata("design:type", String)
], GenericHttpBearerCredentialsDTO.prototype, "token", void 0);
