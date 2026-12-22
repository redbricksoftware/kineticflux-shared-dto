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
import { IsPublicHostname } from '../../validators/isPublicHostname.validator.js';
/**
 * Credentials for a Databricks personal access token ConnectorInstance
 * (authType=DATABRICKS_PAT).
 *
 * host is the BARE workspace hostname (e.g. "adb-1234567890123456.7.azuredatabricks.net"):
 * svc's SSRF guard, the runner and the Databricks SDK each add the scheme themselves.
 * token is the Databricks personal access token generated via User Settings →
 * Developer → Access tokens. httpPath identifies the SQL warehouse or cluster
 * endpoint (e.g. "/sql/1.0/warehouses/abc123def456").
 *
 * Resolved envelope:
 * `{ authType: 'DATABRICKS_PAT', creds: { host, token, httpPath } }`.
 */
export class DatabricksPatCredentialsDTO {
    host;
    token;
    httpPath;
}
__decorate([
    ApiProperty({
        description: 'Databricks workspace hostname, without the https:// prefix.',
        example: 'adb-1234567890123456.7.azuredatabricks.net',
    }),
    IsPublicHostname(),
    __metadata("design:type", String)
], DatabricksPatCredentialsDTO.prototype, "host", void 0);
__decorate([
    ApiProperty({
        description: 'Databricks personal access token (dapi* format). Azure tokens end in a "-<digit>" suffix.',
        example: 'dapi1234567890abcdef1234567890abcdef',
    }),
    IsString(),
    Length(10, 512),
    Matches(/^dapi[a-f0-9]{32,}(-\d)?$/, {
        message: 'token must be a Databricks personal access token (dapi followed by 32+ lowercase hex chars and an optional "-<digit>" suffix)',
    }),
    __metadata("design:type", String)
], DatabricksPatCredentialsDTO.prototype, "token", void 0);
__decorate([
    ApiProperty({
        description: 'HTTP path for the SQL warehouse or cluster endpoint.',
        example: '/sql/1.0/warehouses/abc123def456',
    }),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], DatabricksPatCredentialsDTO.prototype, "httpPath", void 0);
