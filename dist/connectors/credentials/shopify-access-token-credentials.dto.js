var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class ShopifyAccessTokenCredentialsDTO {
    shop;
    accessToken;
}
__decorate([
    ApiProperty({
        description: 'Shopify store domain (*.myshopify.com). Identifies the store for every Admin API call.',
        example: 'my-store.myshopify.com',
    }),
    IsString(),
    Matches(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]\.myshopify\.com$/, {
        message: 'shop must be a valid *.myshopify.com domain',
    }),
    Length(1, 128),
    __metadata("design:type", String)
], ShopifyAccessTokenCredentialsDTO.prototype, "shop", void 0);
__decorate([
    ApiProperty({
        description: 'Shopify Admin API access token (private app or custom app). Sent as the X-Shopify-Access-Token header.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4096),
    __metadata("design:type", String)
], ShopifyAccessTokenCredentialsDTO.prototype, "accessToken", void 0);
