"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_WEBHOOK_TRIGGER_CONFIG = void 0;
const trigger_enum_1 = require("../shared/enums/trigger.enum");
exports.DEFAULT_WEBHOOK_TRIGGER_CONFIG = {
    signatureStrategy: trigger_enum_1.SignatureStrategyENUM.HMAC_SHA256,
    signatureHeader: 'X-Kf-Signature',
    timestampHeader: 'X-Kf-Timestamp',
    replayWindowSeconds: 300,
    maxBodyBytes: 1_048_576,
    vendor: 'generic',
    captureBody: false,
};
