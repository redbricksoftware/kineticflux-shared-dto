import { Column, Entity, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StandardFields } from '../shared/models/standardField.entity';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum';

@Unique('UQ_connectors_vendor', ['vendor'])
@Entity('connectors')
export class Connector {
  @ApiProperty({ format: 'uuid' })
  @PrimaryGeneratedColumn('uuid')
  connectorId: string;

  @ApiProperty({ description: "Vendor slug, e.g. 'adp', 'slack'. Matches ComponentManifestDTO.vendor." })
  @Column({ type: 'text', nullable: false })
  vendor: string;

  @ApiProperty({ description: 'User-facing display name, e.g. ADP Workforce Now' })
  @Column({ type: 'text', nullable: false })
  displayName: string;

  @ApiProperty({ enum: ConnectorCategoryENUM })
  @Column({ type: 'enum', enum: ConnectorCategoryENUM, enumName: 'connectors_category_enum', nullable: false })
  category: ConnectorCategoryENUM;

  @ApiPropertyOptional({ description: 'Lucide icon name or vendor logo identifier' })
  @Column({ type: 'text', nullable: true })
  icon: string | null;

  @ApiProperty({ enum: ConnectorAuthTypeENUM })
  @Column({ type: 'enum', enum: ConnectorAuthTypeENUM, enumName: 'connectors_authtype_enum', nullable: false })
  authType: ConnectorAuthTypeENUM;

  @ApiPropertyOptional({ description: 'Public docs landing page URL' })
  @Column({ type: 'text', nullable: true })
  docsUrl: string | null;

  @ApiProperty({ enum: ConnectorStatusENUM, default: ConnectorStatusENUM.GA })
  @Column({ type: 'enum', enum: ConnectorStatusENUM, enumName: 'connectors_status_enum', nullable: false, default: ConnectorStatusENUM.GA })
  status: ConnectorStatusENUM;

  @ApiPropertyOptional({ description: 'Shown in UI when status = DEPRECATED' })
  @Column({ type: 'text', nullable: true })
  deprecationNote: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
