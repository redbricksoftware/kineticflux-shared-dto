import { TokenBillingExportStatusENUM } from '../shared/enums/tokenBillingExportStatus.enum.js';
export declare class TriggerBillingExportDTO {
    period: string;
}
export declare class BillingExportBreakdownRowDTO {
    llm: string;
    model: string;
    inputTokens: string;
    outputTokens: string;
    cacheWriteTokens: string;
    cacheReadTokens: string;
    costCents: string;
}
export declare class BillingExportPeriodDTO {
    start: string;
    end: string;
}
export declare class BillingExportPayloadDTO {
    orgId: string;
    currency: string;
    period: BillingExportPeriodDTO;
    totalCostCents: string;
    eventCount: number;
    breakdownByModel: BillingExportBreakdownRowDTO[];
    lineItemsUrl: string;
}
export declare class BillingExportRunRowDTO {
    id: string;
    orgId: string;
    periodStart: string;
    periodEnd: string;
    totalCostCents: string;
    currency: string;
    eventCount: number;
    status: TokenBillingExportStatusENUM;
    attempts: number;
    lastError: string | null;
    deliveredAt: string | null;
    payloadHash: string;
    createdAt: string;
}
