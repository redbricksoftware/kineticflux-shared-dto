import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsEnum, IsOptional, IsString, IsUUID, MaxLength, ValidateIf, ValidateNested } from 'class-validator';
import { Check, Column, CreateDateColumn, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn, Relation, UpdateDateColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import type { FlowEdge, FlowNode } from '../runs/flow.entity';
import { TemplateScopeENUM } from '../shared/enums/templateScope.enum';
import { Category, CategoryRowDTO } from './category.entity';

@Entity('templates')
@Check(
  'ck_template_scope_org_coherence',
  `("scope" = 'PLATFORM' AND "organizationId" IS NULL)
   OR ("scope" = 'ORG' AND "organizationId" IS NOT NULL)`,
)
export class Template {
  @PrimaryGeneratedColumn('uuid')
  templateId: string;

  @Column({ type: 'enum', enum: TemplateScopeENUM, nullable: false })
  scope: TemplateScopeENUM;

  @Index()
  @Column({ type: 'uuid', nullable: true })
  organizationId: string | null;

  @ManyToOne(() => Organization, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization> | null;

  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  icon: string | null;

  @Column({ type: 'varchar', length: 32, nullable: true })
  gradient: string | null;

  @Column({ type: 'jsonb', nullable: false })
  nodes: FlowNode[];

  @Column({ type: 'jsonb', nullable: false })
  edges: FlowEdge[];

  @Index()
  @Column({ type: 'uuid', nullable: true })
  createdBy: string | null;

  @Column({ type: 'uuid', nullable: true })
  updatedBy: string | null;

  @Index()
  @Column({ type: 'timestamptz', nullable: true })
  archivedAt: Date | null;

  @Column({ type: 'timestamptz', nullable: true })
  deletedAt: Date | null;

  @Column({ type: 'text', nullable: true })
  aiSummary: string | null;

  @Column({ type: 'text', nullable: true })
  aiUsageNotes: string | null;

  @ManyToMany(() => Category)
  @JoinTable({
    name: 'template_categories',
    joinColumn: { name: 'templateId', referencedColumnName: 'templateId' },
    inverseJoinColumn: { name: 'categoryId', referencedColumnName: 'categoryId' },
  })
  categories: Category[];

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}

// ----------------------------- DTOs -----------------------------

export class BlankedFieldDTO {
  @ApiProperty()
  @IsString()
  nodeId: string;

  @ApiProperty()
  @IsString()
  fieldName: string;
}

export class CreateTemplateDTO {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  sourceFlowId: string;

  @ApiProperty({ maxLength: 255 })
  @IsString()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ maxLength: 64 })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({ maxLength: 32 })
  @IsString()
  @IsOptional()
  @MaxLength(32)
  gradient?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  aiSummary?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  aiUsageNotes?: string;

  @ApiPropertyOptional({ type: [BlankedFieldDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlankedFieldDTO)
  @IsOptional()
  blankedFields?: BlankedFieldDTO[] = [];

  @ApiPropertyOptional({ type: [String], format: 'uuid' })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  @IsOptional()
  categoryIds?: string[] = [];

  @ApiProperty({ enum: TemplateScopeENUM })
  @IsEnum(TemplateScopeENUM)
  scope: TemplateScopeENUM;

  @ApiPropertyOptional({ format: 'uuid' })
  @ValidateIf((o) => o.scope === TemplateScopeENUM.ORG)
  @IsUUID()
  organizationId?: string;
}

export class UpdateTemplateDTO {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  sourceFlowId: string;

  @ApiProperty({ maxLength: 255 })
  @IsString()
  @MaxLength(255)
  name: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ maxLength: 64 })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({ maxLength: 32 })
  @IsString()
  @IsOptional()
  @MaxLength(32)
  gradient?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  aiSummary?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  aiUsageNotes?: string;

  @ApiPropertyOptional({ type: [BlankedFieldDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlankedFieldDTO)
  @IsOptional()
  blankedFields?: BlankedFieldDTO[] = [];

  @ApiPropertyOptional({ type: [String], format: 'uuid' })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  @IsOptional()
  categoryIds?: string[];
}

export class PatchTemplateDTO {
  @ApiPropertyOptional({ maxLength: 255 })
  @IsString()
  @MaxLength(255)
  @IsOptional()
  name?: string;

  /**
   * Field-clear semantics — `@ValidateIf((_, v) => v !== null)` lets explicit `null`
   * pass through (clears the column); `@IsOptional()` treats absence as "leave alone".
   */
  @ApiPropertyOptional({ nullable: true })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @IsOptional()
  description?: string | null;

  @ApiPropertyOptional({ maxLength: 64, nullable: true })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(64)
  @IsOptional()
  icon?: string | null;

  @ApiPropertyOptional({ maxLength: 32, nullable: true })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(32)
  @IsOptional()
  gradient?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @IsOptional()
  aiSummary?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @IsOptional()
  aiUsageNotes?: string | null;

  @ApiPropertyOptional({ type: [String], format: 'uuid' })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  @IsOptional()
  categoryIds?: string[];
}

export class TemplateRowDTO {
  @ApiProperty({ format: 'uuid' })
  templateId: string;

  @ApiProperty({ enum: TemplateScopeENUM })
  scope: TemplateScopeENUM;

  @ApiPropertyOptional({ format: 'uuid', nullable: true })
  organizationId: string | null;

  @ApiProperty()
  name: string;

  @ApiPropertyOptional({ nullable: true })
  description: string | null;

  @ApiPropertyOptional({ nullable: true })
  icon: string | null;

  @ApiPropertyOptional({ nullable: true })
  gradient: string | null;

  @ApiPropertyOptional({ nullable: true })
  aiSummary: string | null;

  @ApiPropertyOptional({ nullable: true })
  aiUsageNotes: string | null;

  @ApiPropertyOptional({ nullable: true })
  archivedAt: Date | null;

  @ApiProperty({ type: [CategoryRowDTO] })
  categories: CategoryRowDTO[];

  @ApiPropertyOptional({ format: 'uuid', nullable: true })
  createdBy: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiPropertyOptional({ format: 'uuid', nullable: true })
  updatedBy: string | null;

  @ApiProperty()
  updatedAt: Date;
}

export class TemplateDetailDTO extends TemplateRowDTO {
  @ApiProperty({ description: 'ReactFlow node array snapshot.' })
  nodes: FlowNode[];

  @ApiProperty({ description: 'ReactFlow edge array snapshot.' })
  edges: FlowEdge[];
}

export class HardDeleteConflictDTO {
  @ApiProperty({ type: [String], format: 'uuid' })
  referencingFlowIds: string[];
}
