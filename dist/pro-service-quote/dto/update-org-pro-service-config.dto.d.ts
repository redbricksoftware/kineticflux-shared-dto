/**
 * shared-dto-08-F1: @IsNumberString({ no_symbols: true }) rejects decimal strings
 * (e.g. '99.99') because no_symbols treats the decimal point as a symbol. But the
 * backing column is numeric(10,2) — it stores two decimal places — so whole-dollar-only
 * rates were an unintended DTO constraint.
 *
 * Replaced with a @Matches pattern that accepts non-negative decimals with up to 2
 * fractional digits, matching the DB precision.
 *
 * DTO-ARCH-009/QUAL-004: exported so the sibling platform-settings DTO
 * (update-settings.dto.ts) shares this fix instead of re-introducing the same
 * @IsNumberString bug against its own numeric(10,2) rate columns.
 */
export declare const RATE_REGEX: RegExp;
export declare class UpdateOrgProServiceConfigDTO {
    rateLowPerHour?: string | null;
    rateHighPerHour?: string | null;
}
export interface OrgProServiceConfigRead {
    organizationId: string;
    rateLowPerHour: string | null;
    rateHighPerHour: string | null;
    updatedAt: string;
}
