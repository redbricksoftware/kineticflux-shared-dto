export declare class ComponentBreakdownItem {
    type: string;
    minutesLow: number;
    minutesHigh: number;
}
export declare class PreviewProServiceQuoteDTO {
    minutesLow: number;
    minutesHigh: number;
    rateLowPerHour: string | null;
    rateHighPerHour: string | null;
    costLow: string | null;
    costHigh: string | null;
    headlineSummary: string;
    narrative: string;
    conversationSummary: string | null;
    componentBreakdown: ComponentBreakdownItem[];
}
