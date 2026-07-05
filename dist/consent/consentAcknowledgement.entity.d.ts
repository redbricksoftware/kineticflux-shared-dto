import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { ConsentFrequencyENUM } from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
import { ConsentNotice } from './consentNotice.entity.js';
/**
 * Append-only audit row. NEVER updated, NEVER deleted. Version bumps on the
 * notice invalidate old acks by version comparison, not by touching rows.
 *
 * `frequency` is denormalized from the notice at signing time so the
 * ONCE-dedup partial unique indexes can live on this table.
 */
export declare class ConsentAcknowledgement {
    ackId: string;
    noticeId: string;
    notice: Relation<ConsentNotice>;
    noticeVersion: number;
    organizationId: string;
    organization: Relation<Organization>;
    userId: string | null;
    ackedByUserId: string;
    ackedByRole: RoleENUM;
    frequency: ConsentFrequencyENUM;
    createdAt: Date;
}
