var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
/**
 * Credentials for an LDAP ConnectorInstance (authType=LDAP_BIND).
 *
 * Three-field shape: url (metadata) + bindDN (metadata) + bindPassword (Vault).
 * The runner constructs an `ldapts` Client against the url, performs a simple
 * bind with bindDN + bindPassword, runs the action, and always unbinds in
 * a finally block.
 *
 * NOTE: The cloud runner targets PUBLICLY-REACHABLE LDAPS endpoints
 * (e.g. JumpCloud `ldaps://ldap.jumpcloud.com:636`).  Private-network
 * corporate LDAP via the on-prem agent runner is future work — the SSRF
 * guard correctly blocks private hosts for cloud instances.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - url          → metadata (text-typed, non-secret — the endpoint URL)
 *   - bindDN       → metadata (text-typed, non-secret — the bind distinguished name)
 *   - bindPassword → Vault (password-typed, secret)
 *
 * Resolved envelope:
 * `{ authType: 'LDAP_BIND', creds: { url: string, bindDN: string, bindPassword: string } }`.
 *
 * The bindPassword MUST NOT appear in any log or error message.
 * The runner performs the bind itself — svc never calls the LDAP server.
 */
export class LdapBindCredentialsDTO {
    url;
    bindDN;
    bindPassword;
}
__decorate([
    ApiProperty({
        description: 'LDAP server URL (e.g. ldaps://ldap.jumpcloud.com:636). Must be a publicly-reachable endpoint. Stored as metadata (non-secret).',
        example: 'ldaps://ldap.jumpcloud.com:636',
    }),
    IsPublicUrl({ protocols: ['ldap', 'ldaps'] }),
    MaxLength(2048),
    __metadata("design:type", String)
], LdapBindCredentialsDTO.prototype, "url", void 0);
__decorate([
    ApiProperty({
        description: 'Bind DN — the distinguished name used to authenticate (e.g. uid=svc,ou=Users,o=...,dc=jumpcloud,dc=com). Stored as metadata (non-secret).',
        example: 'uid=svc,ou=Users,o=abc123,dc=jumpcloud,dc=com',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], LdapBindCredentialsDTO.prototype, "bindDN", void 0);
__decorate([
    ApiProperty({
        description: 'Bind password for the bind DN. Stored as a secret in Vault. Never included in logs or error messages.',
        example: 'sup3r-s3cr3t',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], LdapBindCredentialsDTO.prototype, "bindPassword", void 0);
