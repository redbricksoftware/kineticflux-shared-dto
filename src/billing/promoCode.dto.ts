export interface MintPromoCodeDTO {
  /** Either percentOff (1-100) OR amountOffCents — validated exclusive by the request DTO. */
  percentOff?: number;
  amountOffCents?: string;
  currency?: string; // required when amountOffCents set; 'usd'
  code: string; // customer-facing code
  maxRedemptions?: number;
  expiresAt?: string; // ISO
}
export interface PromoCodeDTO {
  id: string;
  code: string;
  couponId: string;
  active: boolean;
}
