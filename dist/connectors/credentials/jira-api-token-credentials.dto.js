var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsEmail, IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class JiraApiTokenCredentialsDTO {
    domain;
    email;
    apiToken;
}
__decorate([
    ApiProperty({
        description: 'Jira Cloud site hostname (*.atlassian.net). Identifies the tenant for every API call.',
        example: 'mycompany.atlassian.net',
    }),
    IsString(),
    Matches(/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.atlassian\.net$/i, {
        message: 'domain must be a valid *.atlassian.net hostname',
    }),
    Length(1, 128),
    __metadata("design:type", String)
], JiraApiTokenCredentialsDTO.prototype, "domain", void 0);
__decorate([
    ApiProperty({
        description: 'Atlassian account email address associated with the API token.',
        example: 'integration@example.com',
    }),
    IsString(),
    IsEmail(),
    Length(1, 320),
    __metadata("design:type", String)
], JiraApiTokenCredentialsDTO.prototype, "email", void 0);
__decorate([
    ApiProperty({
        description: 'Atlassian API token. Generated at id.atlassian.com → Security → API tokens.',
        example: '••••',
    }),
    IsString(),
    Length(10, 4096),
    __metadata("design:type", String)
], JiraApiTokenCredentialsDTO.prototype, "apiToken", void 0);
