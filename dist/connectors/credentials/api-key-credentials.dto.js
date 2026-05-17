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
exports.ApiKeyCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for any vendor ConnectorInstance whose authType is API_KEY.
 * Generic on purpose — vendors with distinct key formats (Stripe sk_*, HubSpot
 * pat-*, Pipedrive 40-hex, etc.) validate the prefix at the connector runtime
 * (e.g. makeStripeClient). The DTO only enforces non-empty string + length cap.
 *
 * Stored encrypted in ConnectorInstance.credsJson; resolved at runtime by
 * ctx.connectorInstanceResolver into { authType: 'API_KEY', creds: { apiKey } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6+
 */
class ApiKeyCredentialsDTO {
    apiKey;
}
exports.ApiKeyCredentialsDTO = ApiKeyCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor API key. Format is vendor-specific (Stripe sk_test_*, HubSpot pat-*, etc.).',
        example: 'sk_test_4eC39HqLyjWDarjtT1zdp7dc',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 4096),
    __metadata("design:type", String)
], ApiKeyCredentialsDTO.prototype, "apiKey", void 0);
