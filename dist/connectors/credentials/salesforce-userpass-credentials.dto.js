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
 * Credentials for a Salesforce ConnectorInstance (authType=SALESFORCE_USERPASS).
 * Classic SOAP login flow: loginUrl + username + password + securityToken.
 * loginUrl is non-sensitive (test/prod selector); the other 3 fields are
 * sensitive and live in Vault. Per-org migration to OAuth2 is future work.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6.
 */
export class SalesforceUserpassCredentialsDTO {
    loginUrl;
    username;
    password;
    securityToken;
}
__decorate([
    ApiProperty({
        description: 'Login URL — https://login.salesforce.com (prod) or https://test.salesforce.com (sandbox).',
        example: 'https://login.salesforce.com',
    }),
    IsPublicUrl({ protocols: ['https'] }),
    MaxLength(2048),
    __metadata("design:type", String)
], SalesforceUserpassCredentialsDTO.prototype, "loginUrl", void 0);
__decorate([
    ApiProperty({
        description: 'Salesforce username (typically an email).',
        example: 'integration@example.com',
    }),
    IsString(),
    Length(1, 320),
    __metadata("design:type", String)
], SalesforceUserpassCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'Salesforce password (sensitive).',
        example: 'hunter2',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], SalesforceUserpassCredentialsDTO.prototype, "password", void 0);
__decorate([
    ApiProperty({
        description: 'Per-user security token (sensitive). Set up under Personal Settings → Reset My Security Token.',
        example: 'AbCdEfGhIjKlMnOp',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], SalesforceUserpassCredentialsDTO.prototype, "securityToken", void 0);
