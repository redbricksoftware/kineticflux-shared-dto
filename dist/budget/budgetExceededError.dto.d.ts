import type { BudgetRemainingDTO } from '../token-svc/budgetCheck.dto.js';
import type { CreditCapWindowENUM } from '../shared/enums/creditCapWindow.enum.js';
import type { TokenBudgetBlockerENUM } from '../shared/enums/tokenBudgetBlocker.enum.js';
/**
 * Wire body returned with HTTP 422 when a run is blocked by the org's budget cap.
 * Consumed by web's axios interceptor to render the cap-reached toast.
 */
export interface BudgetExceededErrorDTO {
    code: 'BUDGET_EXCEEDED';
    /** Period whose cutoff was exceeded. Uppercase matches `BudgetVerdictDTO.blockedBy`. */
    blockedBy: TokenBudgetBlockerENUM;
    /**
     * With `blockedBy=CREDITS`: the limit that refused. DAY and WEEK end by themselves, at 00:00 UTC
     * and on Monday, and more credits do not help against them. Absent from an older svc.
     */
    boundWindow?: CreditCapWindowENUM;
    /** With `blockedBy=CREDITS`: whole credits that would be set aside while this runs, if only that did not fit. */
    requiredCredits?: string;
    /** Cents remaining per period (string-encoded bigint). Mirrors `BudgetVerdictDTO.remaining`. */
    remaining: BudgetRemainingDTO;
    /**
     * Configured cutoff cents per period (string-encoded bigint). A field is null when:
     * (a) the org never configured a cutoff for that period (only yearly is required), OR
     * (b) the secondary token-svc config fetch failed during exception construction
     *     (svc fails open on the cap-lookup; renders a no-numbers toast in that case).
     */
    cap: {
        day: string | null;
        week: string | null;
        month: string | null;
        year: string | null;
    };
    currency: string;
    message: string;
}
