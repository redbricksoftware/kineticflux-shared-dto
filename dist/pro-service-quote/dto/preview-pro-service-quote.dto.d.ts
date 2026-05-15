export interface ComponentBreakdownItem {
    type: string;
    minutesLow: number;
    minutesHigh: number;
}
export interface PreviewProServiceQuoteDTO {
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
