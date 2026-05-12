"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SecretKindENUM = void 0;
var SecretKindENUM;
(function (SecretKindENUM) {
    SecretKindENUM["API_KEY"] = "API_KEY";
    SecretKindENUM["OAUTH_TOKEN"] = "OAUTH_TOKEN";
    SecretKindENUM["DB_PASSWORD"] = "DB_PASSWORD";
    SecretKindENUM["WEBHOOK_SECRET"] = "WEBHOOK_SECRET";
    SecretKindENUM["POLLING_SECRET"] = "POLLING_SECRET";
    SecretKindENUM["GENERIC"] = "GENERIC";
})(SecretKindENUM || (exports.SecretKindENUM = SecretKindENUM = {}));
