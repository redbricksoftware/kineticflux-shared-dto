var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * Credentials for a Snowflake key-pair ConnectorInstance
 * (authType=SNOWFLAKE_KEYPAIR).
 *
 * Key-pair authentication is the preferred method for service accounts and
 * automation; it avoids password rotation dependencies. The privateKey field
 * holds the PEM-encoded RSA private key (unencrypted or PKCS#8 encrypted —
 * the runner unwraps it before passing to the Snowflake driver). account is
 * the Snowflake account identifier (e.g. "acme-us-east-1" or "xy12345.us-east-1").
 *
 * Resolved envelope:
 * `{ authType: 'SNOWFLAKE_KEYPAIR', creds: { account, username, privateKey,
 *   database, warehouse, schema, role? } }`.
 */
export class SnowflakeKeypairCredentialsDTO {
    account;
    username;
    privateKey;
    database;
    warehouse;
    schema;
    role;
}
__decorate([
    ApiProperty({
        description: 'Snowflake account identifier (e.g. "acme-us-east-1" or the legacy "xy12345" form).',
        example: 'acme-us-east-1',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "account", void 0);
__decorate([
    ApiProperty({
        description: 'Snowflake username.',
        example: 'KINETICFLUX_SVC',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'PEM-encoded RSA private key (unencrypted PKCS#8 preferred).',
        example: '-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9...\n-----END PRIVATE KEY-----',
    }),
    IsString(),
    Length(100, 16384),
    Matches(/^-----BEGIN /m, { message: 'privateKey must be a PEM-encoded key' }),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "privateKey", void 0);
__decorate([
    ApiProperty({
        description: 'Default Snowflake database name.',
        example: 'MY_DATABASE',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "database", void 0);
__decorate([
    ApiProperty({
        description: 'Snowflake virtual warehouse to use for query execution.',
        example: 'COMPUTE_WH',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "warehouse", void 0);
__decorate([
    ApiProperty({
        description: 'Default schema within the database.',
        example: 'PUBLIC',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "schema", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Snowflake role to assume after connecting. Defaults to the user\'s default role if omitted.',
        example: 'SYSADMIN',
    }),
    IsOptional(),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], SnowflakeKeypairCredentialsDTO.prototype, "role", void 0);
