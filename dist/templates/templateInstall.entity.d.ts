import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Template } from './template.entity.js';
/**
 * Per-org install ledger for COMMUNITY templates: one row per (template, org).
 * Row existence = "this org has installed this template at least once". The
 * unique index makes the counter increment idempotent per org — a template's
 * `installCount` therefore means "distinct orgs that have installed", not raw
 * instantiate events, which closes the client-supplied `basedOnTemplateId`
 * inflation vector (spec §5 counter; §12 hardening). No userId by design —
 * dedupe is per-org and spec §5 surfaces no per-user install tracking.
 */
export declare class TemplateInstall {
    installId: string;
    templateId: string;
    template: Relation<Template>;
    organizationId: string;
    organization: Relation<Organization>;
    createdAt: Date;
}
