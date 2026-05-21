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
exports.MssqlCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a SQL Server ConnectorInstance (authType=MSSQL_USERPASS).
 *
 * Six-field shape: server, port, database, username, password, encrypt.
 * server/port/database/username/encrypt are non-sensitive metadata; password
 * is the single Vault-backed secret.
 *
 * Field naming follows mssql idiom (`server` rather than `host`) and the
 * encrypt toggle replaces the postgres/mysql `ssl` mode select, since SQL
 * Server's TLS model is a boolean on the driver's options bag. Values are
 * stored as the strings `'true'` / `'false'` because CredentialSchemaDTO has
 * no `boolean` field type; the materialiser coerces to Boolean on resolve.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'MSSQL_USERPASS', creds: { server, port, database, username,
 *   password, encrypt } }. Consuming components (database-query) instantiate
 * `mssql.ConnectionPool` per their per-component client wrapper.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - server, port, database, username, encrypt → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 5
 */
class MssqlCredentialsDTO {
    server;
    port;
    database;
    username;
    password;
    encrypt;
}
exports.MssqlCredentialsDTO = MssqlCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SQL Server hostname.',
        example: 'sql.example.com',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], MssqlCredentialsDTO.prototype, "server", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SQL Server TCP port (1-65535). Stored as a numeric string in the form.',
        example: '1433',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 5),
    __metadata("design:type", String)
], MssqlCredentialsDTO.prototype, "port", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SQL Server database name.',
        example: 'production',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 128),
    __metadata("design:type", String)
], MssqlCredentialsDTO.prototype, "database", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SQL Server login.',
        example: 'app_user',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 128),
    __metadata("design:type", String)
], MssqlCredentialsDTO.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SQL Server password. Stored as a secret.',
        example: 'super-secret-password',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], MssqlCredentialsDTO.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Encrypt the connection (TLS). "true" enables TLS; "false" allows plaintext.',
        example: 'true',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['true', 'false']),
    __metadata("design:type", String)
], MssqlCredentialsDTO.prototype, "encrypt", void 0);
