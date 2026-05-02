import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsObject, IsOptional, IsString, IsUUID } from 'class-validator';
import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { StandardFields } from '../shared/models/standardField.entity';

@Entity('Flows')
export class Flow {
  @PrimaryGeneratedColumn('uuid')
  flowId: string;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ nullable: false })
  name: string;

  @Column({ type: 'jsonb', nullable: false, default: () => `'{"vertices":[],"edges":[]}'` })
  data: object;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}

export class CreateFlowDTO {
  @ApiProperty({ description: 'Owning organization', format: 'uuid' })
  @IsUUID()
  organizationId: string;

  @ApiProperty({ description: 'Human-readable flow name' })
  @IsString()
  name: string;

  @ApiPropertyOptional({
    description: 'Graph definition (vertices + edges). Defaults to empty graph.',
    example: { vertices: [], edges: [] },
  })
  @IsObject()
  @IsOptional()
  data?: object;
}

export class UpdateFlowDTO {
  @ApiPropertyOptional({ description: 'Human-readable flow name' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ description: 'Graph definition (vertices + edges).' })
  @IsObject()
  @IsOptional()
  data?: object;

  @ApiPropertyOptional({ description: 'Whether the flow is active' })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
