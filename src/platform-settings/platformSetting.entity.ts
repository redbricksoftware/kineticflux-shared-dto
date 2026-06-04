import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

@Entity('platform_settings')
export class PlatformSetting {
  @ApiProperty({
    description: 'Setting key — unique slug identifying the platform setting, e.g. "maintenance_mode".',
    example: 'maintenance_mode',
    type: String,
  })
  @PrimaryColumn({ type: 'varchar', length: 128 })
  key!: string;

  @ApiProperty({
    description: 'Setting value stored as text. Interpretation is key-specific.',
    example: 'false',
    type: String,
  })
  @Column({ type: 'text' })
  value!: string;

  @ApiPropertyOptional({
    description: 'Human-readable description of the setting purpose; null when not provided.',
    example: 'Enables maintenance-mode banner on all UI pages.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @ApiProperty({
    description: 'ISO timestamp of the most recent update to this setting.',
    example: '2026-05-08T13:24:00.000Z',
    type: String,
    format: 'date-time',
  })
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;

  @ApiPropertyOptional({
    description: 'User id of the admin who last updated this setting; null for system/seed writes.',
    example: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  updatedBy!: string | null;
}
