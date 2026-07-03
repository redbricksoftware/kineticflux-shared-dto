var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsValidTcpPort } from '../../validators/isValidTcpPort.validator.js';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';
/**
 * Credentials for a Postgres ConnectorInstance (authType=POSTGRES_USERPASS).
 *
 * Six-field shape: host, port, database, username, password, ssl. host/port/
 * database/username/ssl are non-sensitive metadata; password is the single
 * Vault-backed secret.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'POSTGRES_USERPASS', creds: { host, port, database, username,
 *   password, ssl } }. Consuming components (database-query, vector-search
 * pgvector, rag pgvector) instantiate `pg.Client` per their per-component
 * client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, database, username, ssl → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a string in the form (CredentialSchemaDTO has no
 * integer type today); the materialiser in
 * connectorInstanceInternal.service.ts coerces to Number on resolve. `ssl`
 * is a `select` with `require` | `disable` values.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
export class PostgresCredentialsDTO {
    host;
    port;
    database;
    username;
    password;
    ssl;
}
__decorate([
    ApiProperty({
        description: 'Postgres server hostname.',
        example: 'db.example.com',
    }),
    IsString(),
    Length(1, 255),
    IsPublicHost(),
    __metadata("design:type", String)
], PostgresCredentialsDTO.prototype, "host", void 0);
__decorate([
    ApiProperty({
        description: 'Postgres TCP port (1-65535). Stored as a numeric string in the form.',
        example: '5432',
    }),
    IsString(),
    Length(1, 5),
    IsValidTcpPort(),
    __metadata("design:type", String)
], PostgresCredentialsDTO.prototype, "port", void 0);
__decorate([
    ApiProperty({
        description: 'Postgres database name.',
        example: 'production',
    }),
    IsString(),
    Length(1, 128),
    __metadata("design:type", String)
], PostgresCredentialsDTO.prototype, "database", void 0);
__decorate([
    ApiProperty({
        description: 'Postgres user.',
        example: 'app_user',
    }),
    IsString(),
    Length(1, 128),
    __metadata("design:type", String)
], PostgresCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'Postgres user password. Stored as a secret.',
        example: 'super-secret-password',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], PostgresCredentialsDTO.prototype, "password", void 0);
__decorate([
    ApiProperty({
        description: 'TLS connection mode. "require" enforces TLS; "disable" allows plaintext.',
        example: 'require',
    }),
    IsString(),
    IsIn(['require', 'disable']),
    __metadata("design:type", String)
], PostgresCredentialsDTO.prototype, "ssl", void 0);
