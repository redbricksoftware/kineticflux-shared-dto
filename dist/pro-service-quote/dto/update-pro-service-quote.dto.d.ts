import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum';
export declare class UpdateProServiceQuoteDTO {
    status?: QuoteStatusENUM;
    assignedAdminUserId?: string;
    adminNotes?: string;
    orgNotes?: string;
    closeReason?: QuoteCloseReasonENUM;
    headlineSummary?: string;
    narrative?: string;
}
