import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { AlertKindENUM, AlertSeverityENUM, AlertSourceENUM } from './alert.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
/**
 * Persistent alert primitive — one row per distinct surfaced incident.
 *
 * See `meta/docs/superpowers/specs/2026-05-08-alert-entity-design.md` for the
 * full producer/consumer contract. The DB-level CHECK constraints encode the
 * ack-vs-resolve distinction (§3.4) and recovery-link invariants.
 */
export declare class Alert {
    alertId: string;
    organizationId: string;
    organization: Relation<Organization>;
    kind: AlertKindENUM;
    severity: AlertSeverityENUM;
    title: string;
    body: string | null;
    source: AlertSourceENUM;
    sourceId: string | null;
    impact: Record<string, unknown>;
    ackBy: string | null;
    ackByUser: Relation<User> | null;
    ackAt: Date | null;
    resolvedAt: Date | null;
    relatedAlertId: string | null;
    relatedAlert: Relation<Alert> | null;
    createdAt: Date;
    standardFields: StandardFields;
}
