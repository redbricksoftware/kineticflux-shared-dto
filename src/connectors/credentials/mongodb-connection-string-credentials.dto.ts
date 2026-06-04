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
  @ApiProperty({
    description:
      'MongoDB connection URI. Stored as a secret. Supports Atlas (mongodb+srv://) and self-hosted (mongodb://) URIs.',
    example: 'mongodb+srv://user:pass@cluster.mongodb.net/mydb',
  })
  @IsString()
  @Length(1, 2048)
  connectionString!: string;

  @ApiPropertyOptional({
    description:
      'Default database name. Overrides the database in the connection string when provided.',
    example: 'production',
  })
  @IsOptional()
  @IsString()
  @Length(1, 128)
  database?: string;
}
