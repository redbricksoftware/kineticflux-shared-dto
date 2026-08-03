import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';
/**
 * ADMIN-FACING read shape — includes `adminNotes` (internal ops/pricing
 * commentary, platform-admin-writable only). Only `pro-service-quote-admin.controller.ts`
 * may return this type. Org-facing routes MUST use `ProServiceQuoteOrgRead`
 * below instead (DTO-SEC-038/SVC-SEC-243 — `adminNotes` is documented
 * "NOT returned to the requesting org" on the entity but was, until this fix,
 * disclosed to the org via this exact shape).
 */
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
/**
 * ORG-FACING read shape — everything `ProServiceQuoteRead` has EXCEPT
 * `adminNotes`. Derived via `Omit` (rather than a hand-duplicated interface)
 * so a future field added to `ProServiceQuoteRead` is inherited automatically
 * instead of requiring a second edit that could be forgotten. Every org-scoped
 * route (submit/list/get/patch in `pro-service-quote.controller.ts`) must
 * return this type, produced by `ProServiceQuoteService.toOrgRead()` — never
 * `toRead()`/`ProServiceQuoteRead` (DTO-SEC-038/SVC-SEC-243).
 */
export type ProServiceQuoteOrgRead = Omit<ProServiceQuoteRead, 'adminNotes'>;
