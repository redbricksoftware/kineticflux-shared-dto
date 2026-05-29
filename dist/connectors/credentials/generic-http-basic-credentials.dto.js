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
 * Credentials for a generic_http ConnectorInstance with authType=BASIC.
 * Both fields persisted to the linked Vault SecretRef (username is co-located
 * with password rather than metadata to keep them inseparable per the SFTP
 * "entire DTO → Vault" precedent for fields you never want to display).
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'BASIC', creds: { username, password } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpBasicCredentialsDTO {
    username;
    password;
}
__decorate([
    ApiProperty({
        description: 'HTTP Basic auth username.',
        example: 'svc-account',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], GenericHttpBasicCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'HTTP Basic auth password.',
        example: 'hunter2',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], GenericHttpBasicCredentialsDTO.prototype, "password", void 0);
