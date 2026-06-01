var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * Credentials supplied by the user in the Anaplan connector modal.
 *
 * Anaplan uses Basic authentication: the user provides a username (email) and
 * password. svc mints a short-lived AnaplanAuthToken by calling
 * `POST https://auth.anaplan.com/token/authenticate` with header
 * `Authorization: Basic base64(username:password)`. Only the minted token is
 * handed to the runner — the password NEVER leaves svc.
 *
 * Fixed authentication endpoint: https://auth.anaplan.com/token/authenticate
 * Fixed API base: https://api.anaplan.com/2/0
 * No per-tenant subdomain — NO SSRF guard needed.
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. The Anaplan
 * AnaplanAuthToken is minted JIT at test time and at every flow run — it is
 * never persisted in Vault.
 *
 * Vault stores: `{ password }`.
 * Instance metadata stores: `{ username }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'ANAPLAN_BASIC', creds: { username, accessToken } }`
 * where `accessToken` is the minted AnaplanAuthToken tokenValue string.
 * Runner sends: `Authorization: AnaplanAuthToken {accessToken}`.
 *
 * Docs: https://anaplan.docs.apiary.io/
 */
export class AnaplanBasicCredentialsDTO {
    username;
    password;
}
__decorate([
    ApiProperty({
        description: 'Anaplan account username (email address). Non-secret — stored in instance.metadata.',
        example: 'user@company.com',
    }),
    IsString(),
    Length(3, 256),
    __metadata("design:type", String)
], AnaplanBasicCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'Anaplan account password. Sensitive — stored in Vault. ' +
            'Used only to mint a short-lived AnaplanAuthToken; the password itself is never sent to the runner.',
        example: 'MyAnaplanPassword123!',
    }),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], AnaplanBasicCredentialsDTO.prototype, "password", void 0);
