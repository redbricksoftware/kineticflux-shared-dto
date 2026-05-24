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
exports.SnowflakePasswordCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Snowflake username/password ConnectorInstance
 * (authType=SNOWFLAKE_PASSWORD).
 *
 * Same shape as SnowflakeKeypairCredentialsDTO but uses a password instead of
 * a PEM private key. Suitable for interactive accounts or environments where
 * key-pair management is impractical. account is the Snowflake account
 * identifier (e.g. "acme-us-east-1" or "xy12345.us-east-1").
 *
 * Resolved envelope:
 * `{ authType: 'SNOWFLAKE_PASSWORD', creds: { account, username, password,
 *   database, warehouse, schema, role? } }`.
 */
class SnowflakePasswordCredentialsDTO {
    account;
    username;
    password;
    database;
    warehouse;
    schema;
    role;
}
exports.SnowflakePasswordCredentialsDTO = SnowflakePasswordCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Snowflake account identifier (e.g. "acme-us-east-1" or the legacy "xy12345" form).',
        example: 'acme-us-east-1',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "account", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Snowflake username.',
        example: 'KINETICFLUX_SVC',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Snowflake account password.',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Default Snowflake database name.',
        example: 'MY_DATABASE',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "database", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Snowflake virtual warehouse to use for query execution.',
        example: 'COMPUTE_WH',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "warehouse", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Default schema within the database.',
        example: 'PUBLIC',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "schema", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Snowflake role to assume after connecting. Defaults to the user\'s default role if omitted.',
        example: 'SYSADMIN',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], SnowflakePasswordCredentialsDTO.prototype, "role", void 0);
