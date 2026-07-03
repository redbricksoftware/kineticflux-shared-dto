var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsBooleanString, IsInt, IsString, Length, Max, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicHost } from '../../validators/isPublicHost.validator.js';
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
export class SmtpCredentialsDTO {
    host;
    port;
    secure;
    username;
    password;
}
__decorate([
    ApiProperty({
        description: 'SMTP server hostname.',
        example: 'smtp.gmail.com',
    }),
    IsString(),
    Length(1, 255)
    // DTO-SEC-005: mirrors runner's DEV_HOSTS allowlist for local Mailpit/MailHog
    // testing (smtp-send-email.component.ts) — outside production only.
    ,
    IsPublicHost({ devAllowlist: ['localhost', '127.0.0.1', 'host.docker.internal'] }),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "host", void 0);
__decorate([
    ApiProperty({
        description: 'SMTP server port (1-65535).',
        example: 587,
    }),
    Type(() => Number),
    IsInt(),
    Min(1),
    Max(65535),
    __metadata("design:type", Number)
], SmtpCredentialsDTO.prototype, "port", void 0);
__decorate([
    ApiProperty({
        description: 'Use TLS / STARTTLS. "true" for implicit TLS (typically port 465); "false" for STARTTLS or plaintext. ' +
            'Stored as a boolean-string in the form ("true"/"false"); the materialiser in ' +
            'connectorInstanceInternal.service.ts coerces to a real boolean in the resolved envelope ' +
            '({ authType: "SMTP", creds: { ..., secure: boolean } }) via JSON.parse.',
        example: 'true',
    }),
    IsBooleanString(),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "secure", void 0);
__decorate([
    ApiProperty({
        description: 'SMTP authentication username.',
        example: 'apikey',
    }),
    IsString(),
    Length(1, 320),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "username", void 0);
__decorate([
    ApiProperty({
        description: 'SMTP authentication password. Stored as a secret.',
        example: 'super-secret-password',
    }),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], SmtpCredentialsDTO.prototype, "password", void 0);
