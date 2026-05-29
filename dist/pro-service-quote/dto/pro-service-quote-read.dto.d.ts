import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';
export interface ProServiceQuoteRead {
    id: string;
    organizationId: string;
    organizationName: string | null;
    flowId: string | null;
    flowName: string | null;
    requesterUserId: string;
    requesterEmail: string | null;
    status: QuoteStatusENUM;
    assignedAdminUserId: string | null;
    estimatedMinutesLow: number;
    estimatedMinutesHigh: number;
    rateLowPerHour: string | null;
    rateHighPerHour: string | null;
    headlineSummary: string;
    narrative: string;
    conversationSummary: string | null;
    orgNotes: string | null;
    adminNotes: string | null;
    submittedAt: string;
    inProgressAt: string | null;
    closedAt: string | null;
    closedByUserId: string | null;
    closeReason: QuoteCloseReasonENUM | null;
    createdAt: string;
    updatedAt: string;
}
