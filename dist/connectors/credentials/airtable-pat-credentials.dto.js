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
exports.AirtablePatCredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for an Airtable ConnectorInstance (authType=AIRTABLE_PAT).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc machinery;
 * resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'AIRTABLE_PAT', creds: { token } }.
 *
 * The token is generated from airtable.com/create/tokens and takes the form
 * `pat*`. The entire payload lives in Vault — there are no non-secret fields
 * that need to live in instance.metadata for this authType.
 */
class AirtablePatCredentialsDTO {
    token;
}
exports.AirtablePatCredentialsDTO = AirtablePatCredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Airtable personal access token (pat*) from airtable.com/create/tokens.',
        example: 'patXXXXXXXXXXXXXX.XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(20, 4096),
    __metadata("design:type", String)
], AirtablePatCredentialsDTO.prototype, "token", void 0);
