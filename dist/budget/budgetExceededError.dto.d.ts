import type { BudgetRemainingDTO } from '../token-svc/budgetCheck.dto';
export interface BudgetExceededErrorDTO {
    code: 'BUDGET_EXCEEDED';
    blockedBy: 'day' | 'week' | 'month' | 'year';
    remaining: BudgetRemainingDTO;
    cap: {
        day: string | null;
        week: string | null;
        month: string | null;
        year: string | null;
    };
    currency: string;
    message: string;
}
