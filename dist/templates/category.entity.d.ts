import { StandardFields } from '../shared/models/standardField.entity';
/** Curated palette keys; must stay in sync with web/src/modals/TemplatesCatalogModal/categoryPalette.ts */
export declare const CATEGORY_COLOR_KEYS: readonly ["SLATE", "BLUE", "INDIGO", "VIOLET", "EMERALD", "AMBER", "ROSE", "STONE"];
export type CategoryColorKey = (typeof CATEGORY_COLOR_KEYS)[number];
export declare class Category {
    categoryId: string;
    name: string;
    icon: string;
    color: string;
    description: string | null;
    createdBy: string | null;
    standardFields: StandardFields;
}
export declare class CreateCategoryDTO {
    name: string;
    icon: string;
    color: CategoryColorKey;
    description?: string;
}
export declare class UpdateCategoryDTO {
    name?: string;
    icon?: string;
    color?: CategoryColorKey;
    description?: string | null;
}
export declare class CategoryRowDTO {
    categoryId: string;
    name: string;
    icon: string;
    color: CategoryColorKey;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
}
/** Body shape for assigning categories — used by template controllers. */
export declare class AssignCategoriesDTO {
    categoryIds: string[];
}
