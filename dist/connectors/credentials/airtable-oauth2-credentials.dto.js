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
exports.AirtableOAuth2CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for an Airtable ConnectorInstance (authType=AIRTABLE_OAUTH2).
 *
 * Produced by the OAuth2 + PKCE handshake in svc — never accepted directly
 * from the client. The DTO exists so the persistence + resolve paths can
 * validate the bytes the handshake stored.
 *
 * Both accessToken and refreshToken are stored encrypted via SecretRef.
 * Airtable rotates the refresh token on each use; the svc callback must store
 * the fresh pair after every refresh.
 */
class AirtableOAuth2CredentialsDTO {
    accessToken;
    refreshToken;
}
exports.AirtableOAuth2CredentialsDTO = AirtableOAuth2CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 access token from Airtable. Short-lived; refreshed via refreshToken.',
        example: 'a1b2c3d4e5f6...',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], AirtableOAuth2CredentialsDTO.prototype, "accessToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'OAuth2 refresh token from Airtable. Rotated on each use — store the fresh value immediately after every token refresh.',
        example: 'r1s2t3u4v5w6...',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], AirtableOAuth2CredentialsDTO.prototype, "refreshToken", void 0);
