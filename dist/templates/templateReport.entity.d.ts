import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../shared/enums/templateReport.enum.js';
import { Template } from './template.entity.js';
/**
 * Append-only report filing against a LIVE community template; staff-resolvable.
 * Spec 2026-07-04-community-templates-design.md §3.
 */
export declare class TemplateReport {
    reportId: string;
    templateId: string;
    template: Relation<Template>;
    reportedByUserId: string;
    /** Reporter's org (threshold counts distinct orgs). */
    organizationId: string;
    organization: Relation<Organization>;
    reason: TemplateReportReasonENUM;
    note: string | null;
    status: TemplateReportStatusENUM;
    resolvedByUserId: string | null;
    createdAt: Date;
    updatedAt: Date;
}
