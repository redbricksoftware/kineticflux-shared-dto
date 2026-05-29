var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * Credentials for a MongoDB ConnectorInstance
 * (authType=MONGODB_CONNECTION_STRING).
 *
 * Two-field shape: connectionString (Vault) + optional database (metadata).
 * The connectionString is the full MongoDB URI
 * (e.g. `mongodb+srv://user:pass@cluster.mongodb.net/mydb`).
 * The database field, when set, overrides the database segment of the URI
 * so the same credential can target a different logical database.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - connectionString → Vault (password-typed secret)
 *   - database         → metadata (text-typed, non-secret)
 *
 * Resolved envelope:
 * `{ authType: 'MONGODB_CONNECTION_STRING', creds: { connectionString, database? } }`.
 *
 * Audit ref: 2026-05-29-runner-connectors-security.md [CRITICAL]
 */
export class MongoDbConnectionStringCredentialsDTO {
    connectionString;
    database;
}
__decorate([
    ApiProperty({
        description: 'MongoDB connection URI. Stored as a secret. Supports Atlas (mongodb+srv://) and self-hosted (mongodb://) URIs.',
        example: 'mongodb+srv://user:pass@cluster.mongodb.net/mydb',
    }),
    IsString(),
    Length(1, 2048),
    __metadata("design:type", String)
], MongoDbConnectionStringCredentialsDTO.prototype, "connectionString", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Default database name. Overrides the database in the connection string when provided.',
        example: 'production',
    }),
    IsOptional(),
    IsString(),
    Length(1, 128),
    __metadata("design:type", String)
], MongoDbConnectionStringCredentialsDTO.prototype, "database", void 0);
