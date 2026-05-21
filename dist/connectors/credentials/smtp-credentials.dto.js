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
exports.SmtpCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for an SMTP ConnectorInstance.
 *
 * Five-field shape: host, port, secure flag, username, password. The host +
 * port + secure trio describe the server endpoint and TLS mode; username +
 * password authenticate.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'SMTP', creds: { host, port, secure, username, password } }.
 * The smtp-send-email component passes these to nodemailer.createTransport.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - host, port, secure, username → metadata (non-secret)
 *   - password → Vault (secret)
 *
 * `port` is stored as a numeric string in the form (CredentialSchemaDTO has
 * no integer type today) but persists as a number once parsed; `secure` is
 * a boolean-string ("true"/"false") in the form and a real boolean in the
 * resolved envelope.
 *
 * Spec: meta/todo_and_plans/2026-05-19-standalone-component-credential-migration-plan.md §Phase 4
 */
class SmtpCredentialsDTO {
    host;
    port;
    secure;
    username;
    password;
}
exports.SmtpCredentialsDTO = SmtpCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SMTP server hostname.',
        example: 'smtp.gmail.com',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 255),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "host", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SMTP server port (1-65535).',
        example: 587,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    __metadata("design:type", Number)
], SmtpCredentialsDTO.prototype, "port", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Use TLS / STARTTLS. "true" for implicit TLS (typically port 465); "false" for STARTTLS or plaintext.',
        example: 'true',
    }),
    (0, class_validator_1.IsBooleanString)(),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "secure", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SMTP authentication username.',
        example: 'apikey',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 320),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "username", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SMTP authentication password. Stored as a secret.',
        example: 'super-secret-password',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "password", void 0);
