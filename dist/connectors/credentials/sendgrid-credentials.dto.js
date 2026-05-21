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
exports.SendgridCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for a SendGrid ConnectorInstance.
 *
 * SendGrid authenticates via a Bearer API key against api.sendgrid.com.
 * Keys are issued in the SendGrid console (Settings → API Keys) and start
 * with `SG.` followed by a base64-encoded body.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'SENDGRID_API_KEY', creds: { apiKey } }. The sendgrid-send-email
 * component passes the key to @sendgrid/mail via sgMail.setApiKey().
 *
 * Why a vendor-specific DTO instead of the generic ApiKeyCredentialsDTO:
 * the resolver envelope's `authType` discriminator is the single source of
 * truth for which secret-shape a component expects. SendGrid gets its own
 * arm so future fields (e.g. a sender-domain identifier) can extend it
 * without affecting unrelated API_KEY consumers.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 4
 */
class SendgridCredentialsDTO {
    apiKey;
}
exports.SendgridCredentialsDTO = SendgridCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SendGrid API key (starts with SG.). Stored as a secret.',
        example: 'SG.xxxxxxxxxxxxxxxxxxxxxx.yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 256),
    (0, class_validator_1.Matches)(/^SG\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/, {
        message: 'apiKey must be a SendGrid API key in the form SG.<id>.<secret>',
    }),
    __metadata("design:type", String)
], SendgridCredentialsDTO.prototype, "apiKey", void 0);
