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
exports.RedisConnectionCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a Redis ConnectorInstance (authType=REDIS_CONNECTION).
 *
 * host/port/username/db/ssl are stored in ConnectorInstance.metadata;
 * password and caCert are stored in Vault via SecretRef.
 *
 * Resolved envelope:
 * `{ authType: 'REDIS_CONNECTION', creds: { host, port, username?, password?,
 *   db, ssl, caCert? } }`.
 */
class RedisConnectionCredentialsDTO {
    host;
    port;
    username;
    password;
    db;
    ssl;
    caCert;
}
exports.RedisConnectionCredentialsDTO = RedisConnectionCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Redis server hostname or IP address.',
        example: 'redis.example.com',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "host", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Redis server port.',
        example: 6379,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    __metadata("design:type", Number)
], RedisConnectionCredentialsDTO.prototype, "port", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Redis ACL username (Redis 6+). Leave empty for legacy AUTH (password-only).',
        example: 'default',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 256),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Redis password (AUTH).',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "password", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Redis database index (0-15).',
        example: 0,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(15),
    __metadata("design:type", Number)
], RedisConnectionCredentialsDTO.prototype, "db", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to use TLS/SSL for the Redis connection.',
        example: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], RedisConnectionCredentialsDTO.prototype, "ssl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'PEM-encoded CA certificate bundle for self-signed or private CA certificates.',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 65536),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "caCert", void 0);
