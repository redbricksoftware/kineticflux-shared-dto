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
 * Credentials for a RabbitMQ ConnectorInstance (authType=RABBITMQ_USERPASS).
 *
 * host/port/username/vhost/ssl are stored in ConnectorInstance.metadata;
 * password and caCert are stored in Vault via SecretRef.
 *
 * Resolved envelope:
 * `{ authType: 'RABBITMQ_USERPASS', creds: { host, port, username, password,
 *   vhost, ssl, caCert? } }`.
 */
export class RabbitMqUserpassCredentialsDTO {
    host;
    port;
    username;
    password;
    vhost;
    ssl;
    caCert;
}
__decorate([
    ApiProperty({
        description: 'RabbitMQ server hostname or IP address.',
        example: 'rabbitmq.example.com',
    }),
    IsString(),
    Length(1, 255),
    IsPublicHost(),
    __metadata("design:type", String)
], RabbitMqUserpassCredentialsDTO.prototype, "host", void 0);
__decorate([
    ApiProperty({
        description: 'RabbitMQ AMQP port (5672 for plain, 5671 for TLS).',
        example: 5672,
    }),
    IsInt(),
    Min(1),
    Max(65535),
    __metadata("design:type", Number)
], RabbitMqUserpassCredentialsDTO.prototype, "port", void 0);
__decorate([
    ApiProperty({
        description: 'RabbitMQ username.',
        example: 'guest',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], RabbitMqUserpassCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'RabbitMQ password.',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], RabbitMqUserpassCredentialsDTO.prototype, "password", void 0);
__decorate([
    ApiProperty({
        description: 'RabbitMQ virtual host. Use "/" for the default vhost.',
        example: '/',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], RabbitMqUserpassCredentialsDTO.prototype, "vhost", void 0);
__decorate([
    ApiProperty({
        description: 'Whether to use TLS/SSL (AMQPS) for the RabbitMQ connection.',
        example: false,
    }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], RabbitMqUserpassCredentialsDTO.prototype, "ssl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'PEM-encoded CA certificate bundle for self-signed or private CA certificates.',
    }),
    IsOptional(),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], RabbitMqUserpassCredentialsDTO.prototype, "caCert", void 0);
