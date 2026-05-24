"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinearApiKeyCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_API_KEY).
 *
 * Personal API keys are generated in Linear Settings → API → Personal API keys.
 * The key starts with `lin_api_` and is stored entirely in Vault. Authenticated
 * via Bearer token against `https://api.linear.app/graphql`.
 */
class LinearApiKeyCredentialsDTO {
    apiKey;
}
exports.LinearApiKeyCredentialsDTO = LinearApiKeyCredentialsDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^lin_api_/, { message: 'API key must start with lin_api_' }),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], LinearApiKeyCredentialsDTO.prototype, "apiKey", void 0);
