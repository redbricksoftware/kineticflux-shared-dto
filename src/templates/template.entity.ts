import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude, Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsEnum, IsInt, IsOptional, IsString, IsUUID, MaxLength, ValidateIf, ValidateNested } from 'class-validator';
import { Check, Column, CreateDateColumn, DeleteDateColumn, Entity, Index, JoinColumn, JoinTable, ManyToMany, ManyToOne, Relation, UpdateDateColumn, VersionColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
import { TemplateReviewStatusENUM } from '../shared/enums/templateReviewStatus.enum.js';
import { TemplateScopeENUM } from '../shared/enums/templateScope.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import { Category, CategoryRowDTO } from './category.entity.js';
import { GRAPH_PAYLOAD_MAX_JSON_BYTES, GraphPayloadDTO } from './graphPayload.dto.js';
import type { PendingTemplateMetadata } from './pendingTemplateMetadata.js';
import type { TemplateScanVerdict } from './templateScanVerdict.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';

@Entity('templates')
@Check(
  'ck_template_scope_org_coherence',
  `("scope" = 'PLATFORM' AND "organizationId" IS NULL)
   OR ("scope" IN ('ORG', 'COMMUNITY') AND "organizationId" IS NOT NULL)`,
)
@Check(
  'ck_template_community_moderation',
  `("scope" = 'COMMUNITY' AND "reviewStatus" IS NOT NULL AND "publishedByUserId" IS NOT NULL AND "attribution" IS NOT NULL)
   OR ("scope" <> 'COMMUNITY' AND "reviewStatus" IS NULL AND "publishedByUserId" IS NULL AND "attribution" IS NULL)`,
)
export class Template {
  @ApiProperty({
    description: 'Template primary key.',
    example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  templateId!: string;

  @ApiProperty({
    description: 'Visibility scope. PLATFORM templates are visible to every org; ORG templates only to their owning org.',
    enum: TemplateScopeENUM,
    enumName: 'TemplateScopeENUM',
  })
  @Column({ type: 'enum', enum: TemplateScopeENUM, nullable: false })
  scope!: TemplateScopeENUM;

  @ApiPropertyOptional({
    description: 'Owning organization id; null for PLATFORM-scoped templates.',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Index()
  @Column({ type: 'uuid', nullable: true })
  organizationId!: string | null;

  @ManyToOne(() => Organization, { nullable: true, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization> | null;

  @ApiProperty({
    description: 'Display name shown in the templates catalog.',
    example: 'Stripe → Slack: payment alerts',
    type: String,
    maxLength: 255,
  })
  @Column({ type: 'varchar', length: 255, nullable: false })
  name!: string;

  @ApiPropertyOptional({
    description: 'Long-form description.',
    example: 'Posts a Slack message every time Stripe records a successful charge.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @ApiPropertyOptional({
    description: 'Lucide icon name shown on the template card.',
    example: 'credit-card',
    type: String,
    maxLength: 64,
    nullable: true,
  })
  @Column({ type: 'varchar', length: 64, nullable: true })
  icon!: string | null;

  @ApiPropertyOptional({
    description: 'Tailwind gradient key shown on the template card.',
    example: 'sunset',
    type: String,
    maxLength: 32,
    nullable: true,
  })
  @Column({ type: 'varchar', length: 32, nullable: true })
  gradient!: string | null;

  @ApiProperty({
    description: 'ReactFlow node array snapshot at template-publish time.',
    type: 'array',
    items: { type: 'object', additionalProperties: true },
  })
  @Column({ type: 'jsonb', nullable: false })
  nodes!: FlowNode[];

  @ApiProperty({
    description: 'ReactFlow edge array snapshot at template-publish time.',
    type: 'array',
    items: { type: 'object', additionalProperties: true },
  })
  @Column({ type: 'jsonb', nullable: false })
  edges!: FlowEdge[];

  @ApiPropertyOptional({
    description: 'User id of the creator.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Index()
  @Column({ type: 'uuid', nullable: true })
  createdBy!: string | null;

  @ApiPropertyOptional({
    description: 'User id of the most recent editor.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  updatedBy!: string | null;

  @ApiProperty({
    description: 'Lifecycle status. ARCHIVED templates are hidden from the default catalog; ACTIVE are shown.',
    enum: TemplateStatusENUM,
    enumName: 'TemplateStatusENUM',
    default: TemplateStatusENUM.ACTIVE,
  })
  @Column({ type: 'enum', enum: TemplateStatusENUM, enumName: 'templates_status_enum', default: TemplateStatusENUM.ACTIVE, nullable: false })
  status!: TemplateStatusENUM;

  // Soft-delete via TypeORM's @DeleteDateColumn — sets `deletedDate` on
  // softDelete() and auto-appends `WHERE deletedDate IS NULL` to find()/findOne()
  // and entity JOINs (QueryBuilder main-entity WHERE must filter explicitly).
  // Standalone (not the StandardFields embed) because templates carries its own
  // bespoke createdAt/updatedAt/createdBy/updatedBy audit columns (an intentional
  // pre-convention exception — see N4); embedding StandardFields would duplicate
  // them. This is the one convention shared across all soft-delete: deletedDate.
  @ApiPropertyOptional({
    description: 'Soft-delete timestamp; null when not deleted.',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @DeleteDateColumn({ type: 'timestamptz' })
  deletedDate?: Date;

  @ApiPropertyOptional({
    description: 'Short summary surfaced to the AI Integration Builder.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  aiSummary!: string | null;

  @ApiPropertyOptional({
    description: 'Longer notes surfaced to the AI Integration Builder.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  aiUsageNotes!: string | null;

  // ----- COMMUNITY scope columns (spec 2026-07-04-community-templates-design.md §3) -----

  // DTO-SEC / SVC-SEC: publisher identity is admin-only (spec §9 — the community
  // review controller is the ONLY surface allowed to expose it). `@Exclude`/
  // `@ApiHideProperty` are a serialization BACKSTOP (matches the
  // ProServiceQuoteSettings.adminNotes pattern): every live read path projects
  // through an explicit DTO mapper that already whitelists this out, so this
  // only fires if some FUTURE/other path serializes a raw `Template` through the
  // global ClassSerializerInterceptor — then it fails safe instead of leaking.
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'uuid', nullable: true })
  publishedByUserId!: string | null;

  @ApiPropertyOptional({ enum: TemplateAttributionENUM })
  @Column({ type: 'enum', enum: TemplateAttributionENUM, enumName: 'template_attribution_enum', nullable: true })
  attribution!: TemplateAttributionENUM | null;

  @ApiPropertyOptional({ enum: TemplateReviewStatusENUM })
  @Index('ix_templates_review_status')
  @Column({ type: 'enum', enum: TemplateReviewStatusENUM, enumName: 'template_review_status_enum', nullable: true })
  reviewStatus!: TemplateReviewStatusENUM | null;

  // Admin-read-only — never serialized in org-facing responses (spec §9). The
  // scan findings can quote flagged secret/PII strings, so this is the most
  // sensitive of the backstopped columns. `@Exclude`/`@ApiHideProperty` fail
  // safe on any raw-entity serialization path; the admin review queue surfaces
  // it deliberately via the `AdminCommunityTemplateRowDTO` mapper (a plain
  // object, unaffected by these entity-scoped decorators).
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'jsonb', nullable: true })
  scanVerdict!: TemplateScanVerdict | null;

  // Provenance into the publisher's private flow graph; never exposed cross-org.
  // Same serialization backstop as `publishedByUserId` above — DTO mappers
  // already whitelist it out; `@Exclude` fails safe on any raw-entity path.
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'uuid', nullable: true })
  sourceFlowId!: string | null;

  @ApiProperty({ type: 'integer', default: 0 })
  @Column({ type: 'int', nullable: false, default: 0 })
  installCount!: number;

  /** Display-only counter; source of truth is template_reports (spec §3). */
  @ApiProperty({ type: 'integer', default: 0 })
  @Column({ type: 'int', nullable: false, default: 0 })
  reportCount!: number;

  /** Publisher-visible review outcome note (e.g. rejection reason). */
  @ApiPropertyOptional()
  @Column({ type: 'text', nullable: true })
  reviewNote!: string | null;

  // Staged graph for a publisher update awaiting scan/review (plan decision 2).
  // This is the UNREVIEWED, NOT-YET-SCANNED community-template graph — the exact
  // payload the community scan pipeline exists to inspect for embedded secrets /
  // PII — so it carries the SAME serialization backstop as the scan verdicts
  // below: `@Exclude`/`@ApiHideProperty` fail safe if a raw `Template` is ever
  // serialized through svc's global ClassSerializerInterceptor (or a structured
  // log), instead of leaking the staged graph cross-org. No DTO mapper surfaces
  // it — the scan/review services read it by direct property access, which these
  // class-transformer decorators do not intercept.
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'jsonb', nullable: true })
  pendingNodes!: FlowNode[] | null;

  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'jsonb', nullable: true })
  pendingEdges!: FlowEdge[] | null;

  // Admin-read-only, same backstop as `scanVerdict` — the staged update's scan
  // findings, surfaced only through the admin review-queue DTO mapper.
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'jsonb', nullable: true })
  pendingScanVerdict!: TemplateScanVerdict | null;

  // Moderation state of the staged update above. Legitimately publisher-visible,
  // but ONLY through the org-scoped `MyCommunityTemplateRowDTO` / admin
  // `AdminCommunityTemplateRowDTO` mappers, which copy it by explicit field
  // access (unaffected by these decorators). The RAW column must never ride a
  // cross-org raw-`Template` serialization, so it gets the same `@Exclude`/
  // `@ApiHideProperty` backstop as the rest of the staged buffer.
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'enum', enum: TemplateReviewStatusENUM, enumName: 'template_review_status_enum', nullable: true })
  pendingReviewStatus!: TemplateReviewStatusENUM | null;

  /**
   * SVC-SEC-242 — staged METADATA for a publisher update awaiting scan/review,
   * the companion to `pendingNodes`/`pendingEdges` above.
   *
   * Before this existed, only the graph was staged: a `publishUpdate` on a LIVE
   * row wrote the new name/description/icon/gradient/attribution straight onto
   * the live entity, so they hit the cross-org catalog IMMEDIATELY, ahead of
   * the async scan — and if the scan later flagged the update, or a moderator
   * rejected it, only the pending GRAPH columns were cleared, leaving the
   * unreviewed text live. A moderator's only remedy was to suspend the whole
   * template.
   *
   * One jsonb column rather than five nullable scalar ones: this is a staging
   * buffer written and cleared as a unit, never queried by field, and five
   * more nullable columns on `templates` would have to be kept in lockstep at
   * every promote/discard site.
   *
   * Non-null ⇒ an update's metadata is staged. Promoted onto the live columns
   * when the update is approved (scan-clean or moderator approve) and DISCARDED
   * on reject — see `CommunityTemplateReviewService` / `CommunityTemplateScanService`.
   */
  // Admin-read-only, same backstop as the scan verdicts — the publisher's
  // proposed (unreviewed) catalog text, surfaced only through the admin
  // review-queue DTO mapper. Fails safe on any raw-entity serialization path.
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  @Column({ type: 'jsonb', nullable: true })
  pendingMetadata!: PendingTemplateMetadata | null;

  /** When the current live graph cleared scan/review. */
  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  @Column({ type: 'timestamptz', nullable: true })
  approvedAt!: Date | null;

  @ApiProperty({
    description: 'Categories assigned to this template (via template_categories join table).',
    type: () => [Category],
  })
  @ManyToMany(() => Category)
  @JoinTable({
    name: 'template_categories',
    joinColumn: { name: 'templateId', referencedColumnName: 'templateId' },
    inverseJoinColumn: { name: 'categoryId', referencedColumnName: 'categoryId' },
  })
  categories!: Relation<Category[]>;

  @ApiProperty({
    description: 'Optimistic-lock version. Pass this back in UpdateTemplateDTO.lockVersion to prevent concurrent edit conflicts.',
    type: Number,
  })
  @VersionColumn()
  lockVersion!: number;

  @ApiProperty({
    description: 'Row creation timestamp.',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty({
    description: 'Row last-updated timestamp.',
    type: String,
    format: 'date-time',
  })
  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}

// ----------------------------- DTOs -----------------------------

export class BlankedFieldDTO {
  @ApiProperty({
    description: 'In-flow node id whose field will be blanked when the template is instantiated.',
    example: 'node-slack-1',
    type: String,
  })
  @IsString()
  @MaxLength(128)
  nodeId!: string;

  @ApiProperty({
    description: 'Name of the input field on that node to blank.',
    example: 'apiKey',
    type: String,
  })
  @IsString()
  @MaxLength(255)
  fieldName!: string;
}

export class CreateTemplateDTO {
  @ApiProperty({
    description: 'Flow id whose nodes/edges snapshot will be copied as the template body.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  sourceFlowId!: string;

  @ApiProperty({
    description: 'Display name shown in the templates catalog.',
    example: 'Stripe → Slack: payment alerts',
    type: String,
    maxLength: 255,
  })
  @IsString()
  @MaxLength(255)
  name!: string;

  @ApiPropertyOptional({
    description: 'Long-form description.',
    example: 'Posts a Slack message every time Stripe records a successful charge.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({
    description: 'Lucide icon name shown on the template card.',
    example: 'credit-card',
    type: String,
    maxLength: 64,
  })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({
    description: 'Tailwind gradient key shown on the template card.',
    example: 'sunset',
    type: String,
    maxLength: 32,
  })
  @IsString()
  @IsOptional()
  @MaxLength(32)
  gradient?: string;

  @ApiPropertyOptional({
    description: 'Short summary surfaced to the AI Integration Builder.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  aiSummary?: string;

  @ApiPropertyOptional({
    description: 'Longer notes surfaced to the AI Integration Builder.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(4000)
  aiUsageNotes?: string;

  @ApiPropertyOptional({
    description: 'Per-node fields to blank when the template is instantiated.',
    type: [BlankedFieldDTO],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlankedFieldDTO)
  @IsOptional()
  blankedFields?: BlankedFieldDTO[] = [];

  @ApiPropertyOptional({
    description: 'Category ids to assign to the template.',
    type: [String],
    format: 'uuid',
    example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
  })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  @IsOptional()
  categoryIds?: string[] = [];

  @ApiProperty({
    description: 'Visibility scope. Must match the route used (PLATFORM for /templates, ORG for /organizations/:orgId/templates).',
    enum: TemplateScopeENUM,
    enumName: 'TemplateScopeENUM',
  })
  @IsEnum(TemplateScopeENUM)
  scope!: TemplateScopeENUM;

  @ApiPropertyOptional({
    description: 'Owning organization id; required when scope === ORG and must match `:orgId`.',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  @ValidateIf((o) => o.scope === TemplateScopeENUM.ORG)
  @IsUUID()
  organizationId?: string;
}

export class UpdateTemplateDTO {
  @ApiProperty({
    description: 'Source flow to re-snapshot nodes/edges from. Mutually exclusive with `graph`.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
    required: false,
  })
  @ValidateIf((o) => !o.graph)
  @IsUUID()
  @IsOptional()
  sourceFlowId?: string;

  @ApiProperty({
    type: () => GraphPayloadDTO,
    description: 'Inline graph for direct edits. Mutually exclusive with `sourceFlowId`.',
    required: false,
  })
  @ValidateIf((o) => !o.sourceFlowId)
  @ValidateNested()
  @Type(() => GraphPayloadDTO)
  // Aligned to the shared 1 MB whole-graph ceiling (== svc's GLOBAL_JSON_BODY_LIMIT).
  // Template routes are NOT in WEBHOOK_INGRESS_PREFIXES, so a >1 MB body 413s at the
  // express parser before class-validator runs; the prior 2 MB value was dead and
  // advertised a ceiling that could never be honored. Same constant flow `data` uses.
  @MaxJsonSize(GRAPH_PAYLOAD_MAX_JSON_BYTES)
  @IsOptional()
  graph?: GraphPayloadDTO;

  @ApiProperty({ type: Number, description: 'Optimistic-lock version loaded with the template. Server returns 409 on mismatch.' })
  @IsInt()
  lockVersion!: number;

  @ApiProperty({
    description: 'Display name shown in the templates catalog.',
    example: 'Stripe → Slack: payment alerts',
    type: String,
    maxLength: 255,
  })
  @IsString()
  @MaxLength(255)
  name!: string;

  @ApiPropertyOptional({
    description: 'Long-form description.',
    example: 'Posts a Slack message every time Stripe records a successful charge.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  description?: string;

  @ApiPropertyOptional({
    description: 'Lucide icon name shown on the template card.',
    example: 'credit-card',
    type: String,
    maxLength: 64,
  })
  @IsString()
  @IsOptional()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({
    description: 'Tailwind gradient key shown on the template card.',
    example: 'sunset',
    type: String,
    maxLength: 32,
  })
  @IsString()
  @IsOptional()
  @MaxLength(32)
  gradient?: string;

  @ApiPropertyOptional({
    description: 'Short summary surfaced to the AI Integration Builder.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(2000)
  aiSummary?: string;

  @ApiPropertyOptional({
    description: 'Longer notes surfaced to the AI Integration Builder.',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MaxLength(4000)
  aiUsageNotes?: string;

  @ApiPropertyOptional({
    description: 'Per-node fields to blank when the template is instantiated.',
    type: [BlankedFieldDTO],
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlankedFieldDTO)
  @IsOptional()
  blankedFields?: BlankedFieldDTO[] = [];

  @ApiPropertyOptional({
    description: 'Replacement set of category ids.',
    type: [String],
    format: 'uuid',
    example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
  })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  @IsOptional()
  categoryIds?: string[];
}

export class PatchTemplateDTO {
  @ApiPropertyOptional({
    description: 'New display name.',
    example: 'Stripe → Slack: payment alerts',
    type: String,
    maxLength: 255,
  })
  @IsString()
  @MaxLength(255)
  @IsOptional()
  name?: string;

  /**
   * Field-clear semantics — `@ValidateIf((_, v) => v !== null)` lets explicit `null`
   * pass through (clears the column); `@IsOptional()` treats absence as "leave alone".
   */
  @ApiPropertyOptional({
    description: 'New description text. `null` clears the column; absence leaves it alone.',
    example: 'Posts a Slack message on every successful charge.',
    type: String,
    nullable: true,
  })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(2000)
  @IsOptional()
  description?: string | null;

  @ApiPropertyOptional({
    description: 'New Lucide icon name. `null` clears the column.',
    example: 'credit-card',
    type: String,
    maxLength: 64,
    nullable: true,
  })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(64)
  @IsOptional()
  icon?: string | null;

  @ApiPropertyOptional({
    description: 'New gradient key. `null` clears the column.',
    example: 'sunset',
    type: String,
    maxLength: 32,
    nullable: true,
  })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(32)
  @IsOptional()
  gradient?: string | null;

  @ApiPropertyOptional({
    description: 'New AI summary text. `null` clears the column.',
    type: String,
    nullable: true,
  })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(2000)
  @IsOptional()
  aiSummary?: string | null;

  @ApiPropertyOptional({
    description: 'New AI usage-notes text. `null` clears the column.',
    type: String,
    nullable: true,
  })
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(4000)
  @IsOptional()
  aiUsageNotes?: string | null;

  @ApiPropertyOptional({
    description: 'Replacement set of category ids.',
    type: [String],
    format: 'uuid',
    example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
  })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  @IsOptional()
  categoryIds?: string[];
}

export class TemplateRowDTO {
  @ApiProperty({
    description: 'Template primary key.',
    example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
    type: String,
    format: 'uuid',
  })
  templateId!: string;

  @ApiProperty({
    description: 'Visibility scope.',
    enum: TemplateScopeENUM,
    enumName: 'TemplateScopeENUM',
  })
  scope!: TemplateScopeENUM;

  @ApiPropertyOptional({
    description: 'Owning organization id; null for PLATFORM-scoped templates.',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  organizationId!: string | null;

  @ApiProperty({
    description: 'Display name.',
    example: 'Stripe → Slack: payment alerts',
    type: String,
  })
  name!: string;

  @ApiPropertyOptional({
    description: 'Long-form description.',
    type: String,
    nullable: true,
  })
  description!: string | null;

  @ApiPropertyOptional({
    description: 'Lucide icon name.',
    example: 'credit-card',
    type: String,
    nullable: true,
  })
  icon!: string | null;

  @ApiPropertyOptional({
    description: 'Gradient key.',
    example: 'sunset',
    type: String,
    nullable: true,
  })
  gradient!: string | null;

  @ApiPropertyOptional({
    description: 'AI summary text.',
    type: String,
    nullable: true,
  })
  aiSummary!: string | null;

  @ApiPropertyOptional({
    description: 'AI usage-notes text.',
    type: String,
    nullable: true,
  })
  aiUsageNotes!: string | null;

  @ApiProperty({
    description: 'Lifecycle status. ARCHIVED templates are hidden from the default catalog; ACTIVE are shown.',
    enum: TemplateStatusENUM,
    enumName: 'TemplateStatusENUM',
  })
  status!: TemplateStatusENUM;

  @ApiProperty({
    description: 'Categories assigned to this template.',
    type: [CategoryRowDTO],
  })
  categories!: CategoryRowDTO[];

  @ApiPropertyOptional({
    description: 'User id of the creator.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  createdBy!: string | null;

  @ApiProperty({
    description: 'Row creation timestamp.',
    type: String,
    format: 'date-time',
  })
  createdAt!: Date;

  @ApiProperty({
    description:
      'Optimistic-lock version. Pass this back in UpdateTemplateDTO.lockVersion to prevent concurrent edit conflicts.',
    type: Number,
  })
  lockVersion!: number;

  @ApiPropertyOptional({
    description: 'User id of the most recent editor.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  updatedBy!: string | null;

  @ApiProperty({
    description: 'Row last-updated timestamp.',
    type: String,
    format: 'date-time',
  })
  updatedAt!: Date;
}

export class TemplateDetailDTO extends TemplateRowDTO {
  @ApiProperty({
    description: 'ReactFlow node array snapshot.',
    type: 'array',
    items: { type: 'object', additionalProperties: true },
  })
  nodes!: FlowNode[];

  @ApiProperty({
    description: 'ReactFlow edge array snapshot.',
    type: 'array',
    items: { type: 'object', additionalProperties: true },
  })
  edges!: FlowEdge[];
}

export class HardDeleteConflictDTO {
  @ApiProperty({
    description: 'Flow ids that still reference the template; surfaced when a hard-delete is rejected with 409.',
    type: [String],
    format: 'uuid',
    example: ['33333333-3333-3333-3333-333333333333'],
  })
  referencingFlowIds!: string[];
}
