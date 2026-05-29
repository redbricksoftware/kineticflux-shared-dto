import { Column, Entity, Unique } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';

@Unique('UQ_connectors_vendor', ['vendor'])
@Entity('connectors')
export class Connector {
  @ApiProperty({
    description: 'Catalog connector primary key (UUID v4).',
    example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  connectorId: string;

  @ApiProperty({
    description: "Vendor slug, e.g. 'adp', 'slack'. Matches ComponentManifestDTO.vendor.",
    example: 'slack',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  vendor: string;

  @ApiProperty({
    description: 'User-facing display name shown in the catalog UI.',
    example: 'Slack',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  displayName: string;

  @ApiProperty({
    description: 'Catalog grouping for the connector picker.',
    enum: ConnectorCategoryENUM,
    enumName: 'ConnectorCategoryENUM',
    example: ConnectorCategoryENUM.COMMUNICATIONS,
  })
  @Column({ type: 'enum', enum: ConnectorCategoryENUM, enumName: 'connectors_category_enum', nullable: false })
  category: ConnectorCategoryENUM;

  @ApiPropertyOptional({
    description: 'Lucide icon name or vendor logo identifier; null if no icon is set.',
    example: 'slack',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  icon: string | null;

  @ApiProperty({
    description: 'Default authentication scheme for this connector. For single-auth vendors this is the only value an instance can use. For multi-auth vendors (e.g. generic_http) it equals allowedAuthTypes[0] and serves as the catalog default; the resolver reads instance.authType when allowedAuthTypes.length > 1.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    example: ConnectorAuthTypeENUM.OAUTH2,
  })
  @Column({ type: 'enum', enum: ConnectorAuthTypeENUM, enumName: 'connectors_authtype_enum', nullable: false })
  authType: ConnectorAuthTypeENUM;

  @ApiProperty({
    description: 'Auth schemes this connector permits per instance. Always non-empty. Single-auth vendors have one entry equal to authType; multi-auth vendors (e.g. generic_http) carry the full allowed set. The wizard renders an auth-method picker when length > 1.',
    enum: ConnectorAuthTypeENUM,
    enumName: 'ConnectorAuthTypeENUM',
    isArray: true,
    example: [ConnectorAuthTypeENUM.BOT_TOKEN],
  })
  @Column({ type: 'text', array: true, nullable: false, default: [] })
  allowedAuthTypes: ConnectorAuthTypeENUM[];

  @ApiPropertyOptional({
    description: 'Public docs landing page URL; null if no docs are linked.',
    example: 'https://api.slack.com/',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  docsUrl: string | null;

  @ApiProperty({
    description: 'Lifecycle / readiness status of the connector in the catalog. Defaults to GA.',
    enum: ConnectorStatusENUM,
    enumName: 'ConnectorStatusENUM',
    default: ConnectorStatusENUM.GA,
    example: ConnectorStatusENUM.GA,
  })
  @Column({ type: 'enum', enum: ConnectorStatusENUM, enumName: 'connectors_status_enum', nullable: false, default: ConnectorStatusENUM.GA })
  status: ConnectorStatusENUM;

  @ApiPropertyOptional({
    description: 'Shown in UI when status = DEPRECATED; null otherwise.',
    example: 'Use the Slack v2 connector instead.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  deprecationNote: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
