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
exports.PaypalOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a PayPal ConnectorInstance with authType=PAYPAL_OAUTH2.
 * Pure server-to-server client_credentials grant — no browser flow.
 *
 * The user supplies these three fields via the connector modal. svc validates
 * by minting a test token at save time. The accessToken is NOT stored here
 * because it is minted JIT during credential resolution — Vault only stores
 * clientSecret; instance.metadata stores environment and clientId.
 *
 * Resolved at runtime into { authType: 'PAYPAL_OAUTH2', creds: {
 *   environment, clientId, clientSecret, accessToken } }.
 */
class PaypalOAuth2CredentialsDTO {
    environment;
    clientId;
    clientSecret;
}
exports.PaypalOAuth2CredentialsDTO = PaypalOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PayPal API environment. Use "sandbox" for testing, "live" for production.',
        enum: ['sandbox', 'live'],
        example: 'sandbox',
    }),
    (0, class_validator_1.IsEnum)(['sandbox', 'live']),
    __metadata("design:type", String)
], PaypalOAuth2CredentialsDTO.prototype, "environment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PayPal application client ID.',
        example: 'AaBbCcDdEeFfGgHhIiJjKk1234567890_abcdefgh',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 200),
    __metadata("design:type", String)
], PaypalOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PayPal application client secret.',
        example: 'EeLLfFgGhHiIjJkKlLmMnN1234567890_abcde',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 200),
    __metadata("design:type", String)
], PaypalOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
