export declare function signWebhookBody(body: string, secret: string): string;
export declare function verifyWebhookSignature(body: string, header: string, secret: string): boolean;
/** Accepts ISO-8601 datetime OR a unix-epoch-seconds integer string. Returns epoch ms, or null. */
export declare function parseWebhookTimestamp(raw: string): number | null;
