import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
export declare class VendorKpiDTO {
    totalCalls: number;
    totalErrors: number;
    errorRate: number;
}
export declare class ConnectorVendorRowDTO {
    vendor: string;
    total: number;
    succeeded: number;
    failed: number;
    failedHandled: number;
    timedOut: number;
    errorRate: number;
    topErrorCode: string | null;
}
export declare class VendorFailureRowDTO {
    flowRunVertexResultId: string;
    organizationId: string;
    organizationName: string | null;
    flowId: string | null;
    flowName: string | null;
    flowRunId: string | null;
    vendor: string;
    componentId: string;
    status: VertexResultStatusENUM;
    errorCode: string | null;
    errorType: string | null;
    errorMessage: string | null;
    createdAt: string;
}
export declare class ConnectorVendorHealthSnapshotDTO {
    kpi: VendorKpiDTO;
    vendors: ConnectorVendorRowDTO[];
    recentFailures: VendorFailureRowDTO[];
    snapshotAt: string;
}
