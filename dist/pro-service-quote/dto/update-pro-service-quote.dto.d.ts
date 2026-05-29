import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';
export declare class UpdateProServiceQuoteDTO {
    status?: QuoteStatusENUM;
    assignedAdminUserId?: string;
    adminNotes?: string;
    orgNotes?: string;
    closeReason?: QuoteCloseReasonENUM;
}
