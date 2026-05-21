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
exports.TwilioCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Twilio ConnectorInstance.
 *
 * Twilio uses HTTP Basic with the Account SID as username and the Auth Token
 * as password. The SID is a public identifier (starts with `AC` followed by
 * 32 hex chars); the token is the 32-hex-char secret that authenticates as
 * the account.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'TWILIO', creds: { accountSid, authToken } }. The runner's
 * sms-send Twilio client consumes that envelope and Base64-encodes the
 * pair for the Authorization header at call time.
 *
 * Why a vendor-specific DTO instead of the generic ApiKeyCredentialsDTO:
 * Twilio has a two-field credential — a public account identifier plus a
 * secret — that doesn't fit the single-field `apiKey` shape. The accountSid
 * lives in ConnectorInstance.metadata (it's not secret) and the authToken
 * lives in Vault; the resolver merges both into the envelope above.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
class TwilioCredentialsDTO {
    accountSid;
    authToken;
}
exports.TwilioCredentialsDTO = TwilioCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Twilio Account SID (starts with AC, followed by 32 hex chars). Public identifier — not secret.',
        example: 'AC0123456789abcdef0123456789abcdef',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(34, 34),
    (0, class_validator_1.Matches)(/^AC[0-9a-fA-F]{32}$/, { message: 'accountSid must be the literal "AC" prefix followed by 32 hex chars' }),
    __metadata("design:type", String)
], TwilioCredentialsDTO.prototype, "accountSid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Twilio Auth Token (32 hex chars). Stored as a secret.',
        example: '0123456789abcdef0123456789abcdef',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(32, 64),
    __metadata("design:type", String)
], TwilioCredentialsDTO.prototype, "authToken", void 0);
