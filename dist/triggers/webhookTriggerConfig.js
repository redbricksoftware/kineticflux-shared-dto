import { SignatureStrategyENUM } from '../shared/enums/trigger.enum.js';
export const DEFAULT_WEBHOOK_TRIGGER_CONFIG = {
    // Default mode is API_KEY: simpler bearer-token auth, no body signing,
    // no timestamp replay window. The HMAC_SHA256 mode is opt-in via the
    // canvas's "Require signed body" advanced toggle, which flips the
    // strategy + header + timestampHeader on save (see TriggerSyncService).
    signatureStrategy: SignatureStrategyENUM.API_KEY,
    signatureHeader: 'X-Api-Key',
    timestampHeader: null,
    replayWindowSeconds: 300,
    maxBodyBytes: 1_048_576,
    vendor: 'generic',
    captureBody: false,
};
