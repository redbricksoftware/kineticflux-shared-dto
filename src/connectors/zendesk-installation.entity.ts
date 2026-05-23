import { Column, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PrimaryUuidV7Column } from '../shared/decorators';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from '../auth/organization.entity';
import { SecretRef } from '../secrets/secretRef.entity';

@Index('IX_zendesk_installations_org', ['organizationId'])
@Entity('zendesk_installations')
export class ZendeskInstallation {
  @ApiProperty({
    description: 'Zendesk installation primary key (UUID v7).',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  zendeskInstallationId: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @ApiProperty({
    description: 'Zendesk account subdomain (e.g., "acmeinc" from acmeinc.zendesk.com).',
    example: 'acmeinc',
    type: String,
  })
  @Column({ type: 'varchar', length: 255, nullable: false })
  subdomain: string;

  @ApiProperty({
    description: 'Reference to the SecretRef row holding the encrypted access token.',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  accessTokenRefId: string;

  @ManyToOne(() => SecretRef, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'accessTokenRefId', referencedColumnName: 'secretRefId' })
  accessTokenRef: Relation<SecretRef>;

  @ApiProperty({
    description: 'Reference to the SecretRef row holding the encrypted refresh token.',
    example: '8e5e3b4c-0c2e-5b4c-9f3f-1b2c3d4e5f60',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  refreshTokenRefId: string;

  @ManyToOne(() => SecretRef, { nullable: false, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'refreshTokenRefId', referencedColumnName: 'secretRefId' })
  refreshTokenRef: Relation<SecretRef>;

  @ApiProperty({
    description: 'Comma-separated list of scopes granted (e.g., "read write").',
    example: 'read write',
    type: String,
  })
  @Column({ type: 'varchar', length: 512, nullable: false })
  scopes: string;

  @ApiProperty({
    description: 'Timestamp when the tokens were initially obtained.',
    example: '2026-05-08T13:24:00.000Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamptz', nullable: false })
  obtainedAt: Date;

  @ApiPropertyOptional({
    description: 'Timestamp when the refresh token was last rotated. Null if never refreshed.',
    example: '2026-05-15T10:30:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  lastRefreshedAt: Date | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
