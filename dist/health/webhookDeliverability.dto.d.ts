import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum.js';
export declare class InboundRollupBucketDTO {
    hourStart: string;
    accepted: number;
    rejected: number;
}
export declare class InboundKpiDTO {
    total: number;
    accepted: number;
    rejected: number;
}
export declare class VendorRowDTO {
    vendor: string;
    total: number;
    accepted: number;
    rejected: number;
    topRejectReason: WebhookDeliveryResultENUM | null;
}
export declare class OutboundDlqRowDTO {
    webhookDeliveryId: string;
    organizationId: string;
    organizationName: string | null;
    flowId: string | null;
    flowName: string | null;
    flowRunId: string | null;
    status: number;
    result: WebhookDeliveryResultENUM;
    errorMessage: string | null;
    receivedAt: string;
}
export declare class WebhookDeliverabilitySnapshotDTO {
    inboundKpi: InboundKpiDTO;
    inboundHourly: InboundRollupBucketDTO[];
    vendors: VendorRowDTO[];
    outboundDlq: OutboundDlqRowDTO[];
    snapshotAt: string;
}
