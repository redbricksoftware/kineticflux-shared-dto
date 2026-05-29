var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
/**
 * RFC-7230 token char set, used for HTTP header names.
 * Disallows spaces, colons, and control chars; permits alphanumerics plus
 * the punctuation set HTTP allows in a field-name.
 */
const HEADER_NAME_PATTERN = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;
/**
 * Credentials for a generic_http ConnectorInstance with authType=API_KEY.
 * Header name is non-sensitive (e.g. 'X-API-Key') so svc persists it to
 * ConnectorInstance.metadata; only `value` goes to Vault.
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'API_KEY', creds: { headerName, value } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpApiKeyCredentialsDTO {
    headerName;
    value;
}
__decorate([
    ApiProperty({
        description: 'HTTP header name carrying the API key, e.g. "X-API-Key" or "Authorization".',
        example: 'X-API-Key',
    }),
    IsString(),
    Length(1, 256),
    Matches(HEADER_NAME_PATTERN, {
        message: 'headerName must be a valid HTTP header field-name (RFC 7230 token).',
    }),
    __metadata("design:type", String)
], GenericHttpApiKeyCredentialsDTO.prototype, "headerName", void 0);
__decorate([
    ApiProperty({
        description: 'API key value sent verbatim as the header value.',
        example: 'sk_live_abc123...',
    }),
    IsString(),
    Length(1, 8192),
    __metadata("design:type", String)
], GenericHttpApiKeyCredentialsDTO.prototype, "value", void 0);
