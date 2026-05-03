import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayUnique,
  IsArray,
  IsIn,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/** Curated palette keys; must stay in sync with web/src/modals/TemplatesCatalogModal/categoryPalette.ts */
export const CATEGORY_COLOR_KEYS = [
  'SLATE',
  'BLUE',
  'INDIGO',
  'VIOLET',
  'EMERALD',
  'AMBER',
  'ROSE',
  'STONE',
] as const;
export type CategoryColorKey = (typeof CATEGORY_COLOR_KEYS)[number];

@Entity('Categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  categoryId: string;

  @Column({ type: 'varchar', length: 64, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 64, nullable: false })
  icon: string;

  @Column({ type: 'varchar', length: 16, nullable: false })
  color: string;

  @Column({ type: 'text', nullable: true })
  description: string | null;

  @Index()
  @Column({ type: 'uuid', nullable: true })
  createdBy: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}

export class CreateCategoryDTO {
  @ApiProperty({ maxLength: 64 })
  @IsString()
  @MaxLength(64)
  name: string;

  @ApiProperty({ maxLength: 64, description: 'Lucide icon name' })
  @IsString()
  @MaxLength(64)
  icon: string;

  @ApiProperty({ enum: CATEGORY_COLOR_KEYS })
  @IsIn(CATEGORY_COLOR_KEYS as unknown as string[])
  color: CategoryColorKey;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateCategoryDTO {
  @ApiPropertyOptional({ maxLength: 64 })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ maxLength: 64 })
  @IsString()
  @MaxLength(64)
  @IsOptional()
  icon?: string;

  @ApiPropertyOptional({ enum: CATEGORY_COLOR_KEYS })
  @IsIn(CATEGORY_COLOR_KEYS as unknown as string[])
  @IsOptional()
  color?: CategoryColorKey;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  description?: string | null;
}

export class CategoryRowDTO {
  @ApiProperty({ format: 'uuid' })
  categoryId: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  icon: string;

  @ApiProperty({ enum: CATEGORY_COLOR_KEYS })
  color: CategoryColorKey;

  @ApiPropertyOptional({ nullable: true })
  description: string | null;

  @ApiPropertyOptional({ format: 'uuid', nullable: true })
  createdBy: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}

/** Body shape for assigning categories — used by template controllers. */
export class AssignCategoriesDTO {
  @ApiProperty({ type: [String], format: 'uuid' })
  @IsArray()
  @ArrayUnique()
  categoryIds: string[];
}
