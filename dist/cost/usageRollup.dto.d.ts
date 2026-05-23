export declare class DailyUsageRollupDTO {
    date: string;
    totalCostCents: string;
    eventCount: string;
}
export declare class DailyUsageRollupResponseDTO {
    items: DailyUsageRollupDTO[];
    from: string;
    to: string;
}
