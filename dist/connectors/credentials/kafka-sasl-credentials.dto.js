var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsBoolean, IsIn, IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicBrokerList } from '../../validators/isPublicBrokerList.validator.js';
/**
 * Credentials for a Kafka SASL ConnectorInstance (authType=KAFKA_SASL).
 *
 * brokers is a comma-separated list of `host:port` pairs (e.g.
 * "broker1:9092,broker2:9092"). saslMechanism selects the authentication
 * algorithm; PLAIN is common for managed Kafka services (Confluent, MSK),
 * SCRAM variants are used for user/password-based key stretching. ssl enables
 * TLS on the broker connection; caCert is an optional PEM bundle for
 * self-signed or private CA certificates.
 *
 * Resolved envelope:
 * `{ authType: 'KAFKA_SASL', creds: { brokers, saslMechanism, username, password, ssl, caCert? } }`.
 */
export class KafkaSaslCredentialsDTO {
    brokers;
    saslMechanism;
    username;
    password;
    ssl;
    caCert;
}
__decorate([
    ApiProperty({
        description: 'Comma-separated list of Kafka broker addresses in host:port format.',
        example: 'broker1.example.com:9092,broker2.example.com:9092',
    }),
    IsString(),
    Length(1, 4096),
    IsPublicBrokerList(),
    __metadata("design:type", String)
], KafkaSaslCredentialsDTO.prototype, "brokers", void 0);
__decorate([
    ApiProperty({
        description: 'SASL authentication mechanism.',
        enum: ['PLAIN', 'SCRAM-SHA-256', 'SCRAM-SHA-512'],
        example: 'PLAIN',
    }),
    IsIn(['PLAIN', 'SCRAM-SHA-256', 'SCRAM-SHA-512']),
    __metadata("design:type", String)
], KafkaSaslCredentialsDTO.prototype, "saslMechanism", void 0);
__decorate([
    ApiProperty({
        description: 'SASL username.',
        example: 'my-kafka-user',
    }),
    IsString(),
    Length(1, 256),
    __metadata("design:type", String)
], KafkaSaslCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'SASL password.',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], KafkaSaslCredentialsDTO.prototype, "password", void 0);
__decorate([
    ApiProperty({
        description: 'Whether to use TLS/SSL for the broker connection.',
        example: true,
    }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], KafkaSaslCredentialsDTO.prototype, "ssl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'PEM-encoded CA certificate bundle for self-signed or private CA certificates.',
    }),
    IsOptional(),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], KafkaSaslCredentialsDTO.prototype, "caCert", void 0);
