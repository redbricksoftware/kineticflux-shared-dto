var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEnum, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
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
/**
 * PayPal API environment. Values are lowercase by vendor contract — they select
 * the API base host (sandbox vs live); the runner's token mint depends on the
 * exact literal, so do NOT uppercase these.
 */
export var PaypalEnvironmentENUM;
(function (PaypalEnvironmentENUM) {
    PaypalEnvironmentENUM["SANDBOX"] = "sandbox";
    PaypalEnvironmentENUM["LIVE"] = "live";
})(PaypalEnvironmentENUM || (PaypalEnvironmentENUM = {}));
export class PaypalOAuth2CredentialsDTO {
    environment;
    clientId;
    clientSecret;
}
__decorate([
    ApiProperty({
        description: 'PayPal API environment. Use "sandbox" for testing, "live" for production.',
        enum: PaypalEnvironmentENUM,
        example: PaypalEnvironmentENUM.SANDBOX,
    }),
    IsEnum(PaypalEnvironmentENUM),
    __metadata("design:type", String)
], PaypalOAuth2CredentialsDTO.prototype, "environment", void 0);
__decorate([
    ApiProperty({
        description: 'PayPal application client ID.',
        example: 'AaBbCcDdEeFfGgHhIiJjKk1234567890_abcdefgh',
    }),
    IsString(),
    Length(20, 200),
    __metadata("design:type", String)
], PaypalOAuth2CredentialsDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({
        description: 'PayPal application client secret.',
        example: 'EeLLfFgGhHiIjJkKlLmMnN1234567890_abcde',
    }),
    IsString(),
    Length(20, 200),
    __metadata("design:type", String)
], PaypalOAuth2CredentialsDTO.prototype, "clientSecret", void 0);
