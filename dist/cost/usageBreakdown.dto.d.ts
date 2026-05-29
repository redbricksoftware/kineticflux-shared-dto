import { UsageBreakdownDimensionENUM } from '../shared/enums/usageBreakdownDimension.enum.js';
export declare class UsageBreakdownItemDTO {
    key: string;
    label: string | null;
    totalCostCents: string;
    eventCount: string;
}
export declare class UsageBreakdownResponseDTO {
    items: UsageBreakdownItemDTO[];
    from: string;
    to: string;
    by: UsageBreakdownDimensionENUM;
}
