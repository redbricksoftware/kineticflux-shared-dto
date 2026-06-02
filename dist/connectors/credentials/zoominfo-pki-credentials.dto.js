var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEmail, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * Credentials supplied by the user in the ZoomInfo connector modal.
 *
 * ZoomInfo uses PKI / JWT server-to-server authentication — there is NO
 * browser-based authorization-code flow. The user provides three values:
 *   - username   — ZoomInfo account username (non-secret, stored in instance.metadata)
 *   - clientId   — ZoomInfo API client ID (non-secret, stored in instance.metadata)
 *   - privateKey — RSA private key in PEM format (sensitive; stored in Vault)
 *
 * Auth flow:
 *   1. Build a JWT signed with RS256 using the privateKey. Claims:
 *      `{ aud: "enterprise_api", iss: "kineticflux", username, client_id, iat, exp }`
 *   2. POST that JWT as `Authorization: Bearer {clientJWT}` to
 *      `https://api.zoominfo.com/authenticate`
 *   3. The response `{ jwt }` contains the actual ZoomInfo access token (~60 min lifetime).
 *   4. Use `Authorization: Bearer {jwt}` against `https://api.zoominfo.com/`.
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. The ZoomInfo JWT is
 * minted JIT at test time and at every flow run — it is never persisted in Vault.
 *
 * Vault stores only: `{ privateKey }`.
 * Instance metadata stores: `{ username, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'ZOOMINFO_PKI', creds: { username, clientId, accessToken } }`.
 *
 * API base: `https://api.zoominfo.com/`
 * Docs: https://api.zoominfo.com/docs
 */
export class ZoominfoPkiCredentialsDTO {
    username;
    clientId;
    privateKey;
}
__decorate([
    ApiProperty({
        description: 'ZoomInfo account username (email address). Non-secret — stored in instance.metadata.',
        example: 'user@example.com',
    }),
    IsString(),
    IsEmail(),
    Length(3, 256),
    __metadata("design:type", String)
], ZoominfoPkiCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'ZoomInfo API client ID. Non-secret — stored in instance.metadata. ' +
            'Obtain from the ZoomInfo Developers portal.',
        example: 'my-client-id',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], ZoominfoPkiCredentialsDTO.prototype, "clientId", void 0);
__decorate([
    ApiProperty({
        description: 'RSA private key in PEM format (sensitive — stored in Vault). ' +
            'Must be the private key registered in the ZoomInfo developer portal for PKI authentication. ' +
            'Generate with: openssl genrsa 2048 | openssl pkcs8 -topk8 -nocrypt',
        example: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9...\n-----END PRIVATE KEY-----',
    }),
    IsString(),
    Length(100, 32768),
    __metadata("design:type", String)
], ZoominfoPkiCredentialsDTO.prototype, "privateKey", void 0);
