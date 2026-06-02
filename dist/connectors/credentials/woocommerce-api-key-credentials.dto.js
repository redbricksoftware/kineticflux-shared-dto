var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
/**
 * Credentials for a WooCommerce ConnectorInstance
 * (authType=WOOCOMMERCE_API_KEY).
 *
 * Three-field shape: storeUrl (metadata) + consumerKey (Vault) + consumerSecret (Vault).
 * WooCommerce REST API v3 authenticates via HTTP Basic auth using consumerKey as
 * the username and consumerSecret as the password.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - storeUrl       → metadata (text-typed, non-secret)
 *   - consumerKey    → Vault (password-typed secret)
 *   - consumerSecret → Vault (password-typed secret)
 *
 * Resolved envelope:
 * `{ authType: 'WOOCOMMERCE_API_KEY', creds: { storeUrl, consumerKey, consumerSecret } }`.
 *
 * Audit ref: 2026-05-29-runner-connectors-security.md [CRITICAL]
 */
export class WoocommerceApiKeyCredentialsDTO {
    storeUrl;
    consumerKey;
    consumerSecret;
}
__decorate([
    ApiProperty({
        description: 'WooCommerce store URL, e.g. https://mystore.com.',
        example: 'https://mystore.com',
    }),
    IsPublicUrl({ protocols: ['https'] }),
    MaxLength(2048),
    __metadata("design:type", String)
], WoocommerceApiKeyCredentialsDTO.prototype, "storeUrl", void 0);
__decorate([
    ApiProperty({
        description: 'WooCommerce REST API consumer key. Generate at WooCommerce → Settings → Advanced → REST API. Stored as a secret.',
        example: 'ck_abc123',
    }),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], WoocommerceApiKeyCredentialsDTO.prototype, "consumerKey", void 0);
__decorate([
    ApiProperty({
        description: 'WooCommerce REST API consumer secret. Generated alongside the consumer key. Stored as a secret.',
        example: 'cs_abc123',
    }),
    IsString(),
    Length(1, 512),
    __metadata("design:type", String)
], WoocommerceApiKeyCredentialsDTO.prototype, "consumerSecret", void 0);
