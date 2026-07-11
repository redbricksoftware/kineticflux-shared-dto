export interface MintPromoCodeDTO {
    /** Either percentOff (1-100) OR amountOffCents — validated exclusive by the request DTO. */
    percentOff?: number;
    amountOffCents?: string;
    currency?: string;
    code: string;
    maxRedemptions?: number;
    expiresAt?: string;
}
export interface PromoCodeDTO {
    id: string;
    code: string;
    couponId: string;
    active: boolean;
}
