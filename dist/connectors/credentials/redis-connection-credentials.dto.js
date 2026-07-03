var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsBoolean, IsInt, IsOptional, IsString, Length, Max, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';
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
export class RedisConnectionCredentialsDTO {
    host;
    port;
    username;
    password;
    db;
    ssl;
    caCert;
}
__decorate([
    ApiProperty({
        description: 'Redis server hostname or IP address.',
        example: 'redis.example.com',
    }),
    IsString(),
    Length(1, 255),
    IsPublicHost(),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "host", void 0);
__decorate([
    ApiProperty({
        description: 'Redis server port.',
        example: 6379,
    }),
    IsInt(),
    Min(1),
    Max(65535),
    __metadata("design:type", Number)
], RedisConnectionCredentialsDTO.prototype, "port", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Redis ACL username (Redis 6+). Leave empty for legacy AUTH (password-only).',
        example: 'default',
    }),
    IsOptional(),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Redis password (AUTH).',
    }),
    IsOptional(),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "password", void 0);
__decorate([
    ApiProperty({
        description: 'Redis database index (0-15).',
        example: 0,
    }),
    IsInt(),
    Min(0),
    Max(15),
    __metadata("design:type", Number)
], RedisConnectionCredentialsDTO.prototype, "db", void 0);
__decorate([
    ApiProperty({
        description: 'Whether to use TLS/SSL for the Redis connection.',
        example: false,
    }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], RedisConnectionCredentialsDTO.prototype, "ssl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'PEM-encoded CA certificate bundle for self-signed or private CA certificates.',
    }),
    IsOptional(),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], RedisConnectionCredentialsDTO.prototype, "caCert", void 0);
