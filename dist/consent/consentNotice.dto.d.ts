import { ConsentAckModeENUM, ConsentFeatureKeyENUM, ConsentFrequencyENUM, ConsentGateTypeENUM } from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
export declare class CreateConsentNoticeDTO {
    key: string;
    title: string;
    body: string;
    gateType: ConsentGateTypeENUM;
    featureKey?: ConsentFeatureKeyENUM;
    ackMode: ConsentAckModeENUM;
    minAckRole?: RoleENUM;
    targetRoles: RoleENUM[];
    frequency: ConsentFrequencyENUM;
    everyTimeTtlHours?: number;
}
export declare class UpdateConsentNoticeDTO {
    title?: string;
    body?: string;
    gateType?: ConsentGateTypeENUM;
    featureKey?: ConsentFeatureKeyENUM | null;
    ackMode?: ConsentAckModeENUM;
    minAckRole?: RoleENUM | null;
    targetRoles?: RoleENUM[];
    frequency?: ConsentFrequencyENUM;
    everyTimeTtlHours?: number;
}
export declare class AcknowledgeConsentDTO {
    noticeVersion: number;
}
/** Response shape for GET /organizations/:orgId/consent/pending. */
export declare class PendingConsentNoticeDTO {
    noticeId: string;
    key: string;
    title: string;
    body: string;
    version: number;
    gateType: ConsentGateTypeENUM;
    featureKey: ConsentFeatureKeyENUM | null;
    minAckRole: RoleENUM | null;
    ackMode: ConsentAckModeENUM;
    frequency: ConsentFrequencyENUM;
    canSign: boolean;
    satisfied: boolean;
}
