import { ConsentAckModeENUM, ConsentFeatureKeyENUM, ConsentFrequencyENUM, ConsentGateTypeENUM, ConsentNoticeStatusENUM } from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
export declare class ConsentNotice {
    noticeId: string;
    key: string;
    title: string;
    body: string;
    version: number;
    gateType: ConsentGateTypeENUM;
    featureKey: ConsentFeatureKeyENUM | null;
    ackMode: ConsentAckModeENUM;
    minAckRole: RoleENUM | null;
    targetRoles: RoleENUM[];
    frequency: ConsentFrequencyENUM;
    everyTimeTtlHours: number;
    status: ConsentNoticeStatusENUM;
    createdAt: Date;
    updatedAt: Date;
}
