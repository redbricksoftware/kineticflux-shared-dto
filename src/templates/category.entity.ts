import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsIn, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { Column, CreateDateColumn, Entity, Index, UpdateDateColumn } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

/** Curated palette keys; must stay in sync with web/src/modals/TemplatesCatalogModal/categoryPalette.ts */
export const CATEGORY_COLOR_KEYS = ['SLATE', 'BLUE', 'INDIGO', 'VIOLET', 'EMERALD', 'AMBER', 'ROSE', 'STONE'] as const;
export type CategoryColorKey = (typeof CATEGORY_COLOR_KEYS)[number];

@Entity('categories')
export class Category {
  @ApiProperty({
    description: 'Primary key for the Category row.',
    example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  categoryId!: string;

  @ApiProperty({
    description: 'Display label.',
    example: 'Communication',
    type: String,
    maxLength: 64,
  })
  @Column({ type: 'varchar', length: 64, nullable: false })
  name!: string;

  @ApiProperty({
    description: 'Lucide icon name.',
    example: 'message-square',
    type: String,
    maxLength: 64,
  })
  @Column({ type: 'varchar', length: 64, nullable: false })
  icon!: string;

  @ApiProperty({
    description: 'Curated palette color key (see CATEGORY_COLOR_KEYS).',
    example: 'BLUE',
    enum: CATEGORY_COLOR_KEYS,
  })
  @Column({ type: 'varchar', length: 16, nullable: false })
  color!: string;

  @ApiPropertyOptional({
    description: 'Optional description text.',
    example: 'Slack, Teams, email components.',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @ApiPropertyOptional({
    description: 'User id of the creator. Null for seed/platform categories.',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Index()
  @Column({ type: 'uuid', nullable: true })
  createdBy!: string | null;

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

export class CreateCategoryDTO {
  @ApiProperty({
    description: 'Display label.',
    example: 'Communication',
    type: String,
    maxLength: 64,
  })
  @IsString()
  @MaxLength(64)
  name!: string;

  @ApiProperty({
    description: 'Lucide icon name.',
    example: 'message-square',
    type: String,
    maxLength: 64,
  })
  @IsString()
  @MaxLength(64)
  icon!: string;

  @ApiProperty({
    description: 'Curated palette color key.',
    enum: CATEGORY_COLOR_KEYS,
  })
  @IsIn(CATEGORY_COLOR_KEYS as unknown as string[])
  color!: CategoryColorKey;

  @ApiPropertyOptional({
    description: 'Optional description text.',
    example: 'Slack, Teams, email components.',
    type: String,
  })
  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateCategoryDTO {
  @ApiPropertyOptional({
    description: 'New display label.',
    example: 'Communication',
    type: String,
    maxLength: 64,
  })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({
    description: 'New Lucide icon name.',
    example: 'message-square',
    type: String,
    maxLength: 64,
  })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  icon?: string;

  @ApiPropertyOptional({
    description: 'New palette color key.',
    enum: CATEGORY_COLOR_KEYS,
  })
  @IsIn(CATEGORY_COLOR_KEYS as unknown as string[])
  @IsOptional()
  color?: CategoryColorKey;

  @ApiPropertyOptional({
    description: 'New description text. `null` clears the column.',
    example: 'Slack, Teams, email components.',
    type: String,
    nullable: true,
  })
  @IsString()
  @IsOptional()
  description?: string | null;
}

export class CategoryRowDTO {
  @ApiProperty({
    description: 'Category primary key.',
    example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
    type: String,
    format: 'uuid',
  })
  categoryId!: string;

  @ApiProperty({
    description: 'Display label.',
    example: 'Communication',
    type: String,
  })
  name!: string;

  @ApiProperty({
    description: 'Lucide icon name.',
    example: 'message-square',
    type: String,
  })
  icon!: string;

  @ApiProperty({
    description: 'Curated palette color key.',
    enum: CATEGORY_COLOR_KEYS,
  })
  color!: CategoryColorKey;

  @ApiPropertyOptional({
    description: 'Optional description text.',
    example: 'Slack, Teams, email components.',
    type: String,
    nullable: true,
  })
  description!: string | null;

  @ApiPropertyOptional({
    description: 'User id of the creator. Null for seed/platform categories.',
    example: '11111111-1111-1111-1111-111111111111',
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
    description: 'Row last-updated timestamp.',
    type: String,
    format: 'date-time',
  })
  updatedAt!: Date;
}

/** Body shape for assigning categories — used by template controllers. */
export class AssignCategoriesDTO {
  @ApiProperty({
    description: 'Set of Category ids to assign to the target template (replaces previous assignments).',
    type: [String],
    format: 'uuid',
    example: ['7e2c4a30-7b9c-4f8a-9c1e-1234567890ab'],
  })
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  categoryIds!: string[];
}
