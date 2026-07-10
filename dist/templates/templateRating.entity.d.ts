import { Relation } from 'typeorm';
import { Template } from './template.entity.js';
/**
 * Thumbs-up rating: row existence = 👍, delete = retract (v1; spec §3).
 * No organizationId by design — ratings are per-user, cross-org.
 */
export declare class TemplateRating {
    ratingId: string;
    templateId: string;
    template: Relation<Template>;
    userId: string;
    createdAt: Date;
}
