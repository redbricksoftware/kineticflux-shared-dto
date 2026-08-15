var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayMinSize, IsArray, IsEnum, IsNotEmpty, IsOptional, IsString, IsUrl, Matches, MaxLength, registerDecorator, ValidatorConstraint, } from 'class-validator';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
export class CatalogConnectorDTO {
    connectorId;
    vendor;
    displayName;
    category;
    icon;
    authType;
    allowedAuthTypes;
    status;
    docsUrl;
    deprecationNote;
    supportsInCanvasCreate;
}
__decorate([
    ApiProperty({
        description: 'Catalog connector primary key (UUID v7).',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "connectorId", void 0);
__decorate([
    ApiProperty({
        description: "Vendor slug. Lowercase, kebab/snake; matches ComponentManifestDTO.vendor (e.g. 'adp', 'slack').",
        example: 'slack',
        type: String,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing display name shown in the catalog UI.',
        example: 'Slack',
        type: String,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    ApiProperty({
        description: 'Catalog grouping for the connector picker.',
        enum: ConnectorCategoryENUM,
        enumName: 'ConnectorCategoryENUM',
        example: ConnectorCategoryENUM.COMMUNICATIONS,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "category", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lucide icon name or vendor logo identifier; null if no icon is set.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    ApiProperty({
        description: 'Default authentication scheme for this connector. For single-auth vendors this is the only value an instance can use. For multi-auth vendors (e.g. generic_http) it equals allowedAuthTypes[0]; the wizard reads allowedAuthTypes to render the auth-method picker.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.OAUTH2,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "authType", void 0);
__decorate([
    ApiProperty({
        description: 'Auth schemes this connector permits per instance. Always non-empty. Single-auth vendors have one entry equal to authType; multi-auth vendors (e.g. generic_http) carry the full allowed set. The wizard renders an auth-method picker when length > 1.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        // connectordto-1-5: example must satisfy the documented invariant
        // allowedAuthTypes[0] === authType (authType example above is OAUTH2). A
        // genuine multi-auth pairing (OAUTH2 default + BOT_TOKEN alternative, as
        // Slack offers) also demonstrates the length > 1 auth-method picker.
        example: [ConnectorAuthTypeENUM.OAUTH2, ConnectorAuthTypeENUM.BOT_TOKEN],
    }),
    __metadata("design:type", Array)
], CatalogConnectorDTO.prototype, "allowedAuthTypes", void 0);
__decorate([
    ApiProperty({
        description: 'Lifecycle / readiness status of the connector in the catalog.',
        enum: ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: ConnectorStatusENUM.GA,
    }),
    __metadata("design:type", String)
], CatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Public docs landing page URL; null if no docs are linked.',
        example: 'https://api.slack.com/',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User-facing message shown when status = DEPRECATED; null otherwise.',
        example: 'Use the Slack v2 connector instead.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CatalogConnectorDTO.prototype, "deprecationNote", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Whether this vendor's credential schema is registered for the in-canvas " +
            'Create-credential modal (svc ConnectorRegistryService). Undefined until ' +
            'the producing read path populates it — see Connector entity WEB-QUAL-004 note.',
        type: Boolean,
        nullable: true,
    }),
    __metadata("design:type", Boolean)
], CatalogConnectorDTO.prototype, "supportsInCanvasCreate", void 0);
// ─── Vendor slug format ──────────────────────────────────────────────────────
// connectordto-1-3: catalog `vendor` is the UQ_connectors_vendor unique key AND
// a `:vendor` URL path segment, and must byte-match a runner
// ComponentManifestDTO.vendor. Every shipped runner connector vendor is
// lowercase alphanumerics plus dash/underscore (e.g. `slack`, `generic_http`,
// `aws-bedrock`, `zoho-crm`, `auth0`, `dynamics365`) — this is the exact slug
// charset all ~190 satisfy. No dots, no uppercase, no whitespace, no empty.
const VENDOR_SLUG_RE = /^[a-z0-9_-]+$/;
// ─── Cross-field validator: allowedAuthTypes[0] must equal authType ──────────
/**
 * Enforces the documented catalog invariant `allowedAuthTypes[0] === authType`
 * (see CatalogConnectorDTO.authType / .allowedAuthTypes and the Connector
 * entity): a connector's default `authType` is always the FIRST entry of its
 * allowed set — for single-auth vendors the sole entry, for multi-auth vendors
 * the catalog default the wizard pre-selects. Without this cross-field check the
 * two fields validate independently, so `authType:OAUTH2 +
 * allowedAuthTypes:[BOT_TOKEN]` slips through (connectordto-1-1).
 *
 * Cross-field-safe: no-ops (returns true) unless BOTH fields are present and
 * `allowedAuthTypes` is a non-empty array — presence/shape are owned by @IsEnum
 * on authType and @IsArray/@ArrayMinSize on allowedAuthTypes, so this constraint
 * never double-reports and stays inert on a DTO that omits either field (e.g. a
 * PartialType update that patches neither).
 */
let AuthTypeIsFirstAllowedConstraint = class AuthTypeIsFirstAllowedConstraint {
    validate(value, args) {
        const obj = args?.object;
        if (!obj)
            return true;
        const authType = obj['authType'];
        // Only enforce when both fields are present and allowedAuthTypes is a
        // non-empty array; other decorators own the "present & well-formed" checks.
        if (authType === undefined || authType === null)
            return true;
        if (!Array.isArray(value) || value.length === 0)
            return true;
        return value[0] === authType;
    }
    defaultMessage(args) {
        const property = args?.property ?? 'allowedAuthTypes';
        return `${property}[0] must equal authType — the default auth scheme must be the first allowed scheme`;
    }
};
AuthTypeIsFirstAllowedConstraint = __decorate([
    ValidatorConstraint({ name: 'authTypeIsFirstAllowed', async: false })
], AuthTypeIsFirstAllowedConstraint);
/**
 * Applies {@link AuthTypeIsFirstAllowedConstraint} to the decorated property.
 * Place on `allowedAuthTypes`; validation fails when its first element differs
 * from the sibling `authType`.
 */
export function IsAuthTypeFirstAllowed(validationOptions) {
    return function (object, propertyName) {
        registerDecorator({
            name: 'authTypeIsFirstAllowed',
            target: object.constructor,
            propertyName: String(propertyName),
            constraints: [],
            options: validationOptions,
            validator: AuthTypeIsFirstAllowedConstraint,
        });
    };
}
/**
 * Catalog-admin WRITE contract for creating a catalog `Connector` row (the
 * companion to the read-only {@link CatalogConnectorDTO}).
 *
 * UNWIRED as of 2026-08-15 (connectordto-1-2): no non-test importer exists.
 * svc's catalog surface is READ-ONLY, and `ConnectorSeed` builds plain
 * `Omit<Connector, …>` objects that bypass class-validator entirely — so these
 * decorators (including the cross-field {@link IsAuthTypeFirstAllowed} and the
 * vendor-slug guard) never run against real traffic today. They are the
 * aspirational validation contract a future catalog-admin CRUD endpoint must
 * adopt; keep them correct so that endpoint inherits enforcement for free.
 * Wiring such an endpoint is out of scope here.
 */
export class CreateCatalogConnectorDTO {
    vendor;
    displayName;
    category;
    icon;
    authType;
    allowedAuthTypes;
    docsUrl;
    status;
    deprecationNote;
}
__decorate([
    ApiProperty({
        description: "Vendor slug, e.g. 'adp', 'slack'. Lowercase, must match ComponentManifestDTO.vendor.",
        example: 'adp',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    Matches(VENDOR_SLUG_RE, {
        message: 'vendor must be a lowercase slug matching /^[a-z0-9_-]+$/ (e.g. slack, generic_http, aws-bedrock)',
    }),
    MaxLength(64),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing display name shown in the catalog UI.',
        example: 'ADP',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    ApiProperty({
        description: 'Catalog grouping for the connector picker.',
        enum: ConnectorCategoryENUM,
        enumName: 'ConnectorCategoryENUM',
        example: ConnectorCategoryENUM.HRIS,
    }),
    IsEnum(ConnectorCategoryENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "category", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lucide icon name or vendor logo identifier.',
        example: 'building-2',
        type: String,
    }),
    IsOptional(),
    IsString(),
    MaxLength(128),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    ApiProperty({
        description: 'Authentication scheme expected when an instance is created for this connector.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.OAUTH2,
    }),
    IsEnum(ConnectorAuthTypeENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "authType", void 0);
__decorate([
    ApiProperty({
        description: 'Auth schemes this connector permits per instance. Always non-empty. Single-auth vendors have one entry equal to authType; multi-auth vendors (e.g. generic_http) carry the full allowed set. The wizard renders an auth-method picker when length > 1.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        example: [ConnectorAuthTypeENUM.OAUTH2],
    }),
    IsArray(),
    ArrayMinSize(1),
    IsEnum(ConnectorAuthTypeENUM, { each: true }),
    IsAuthTypeFirstAllowed(),
    __metadata("design:type", Array)
], CreateCatalogConnectorDTO.prototype, "allowedAuthTypes", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Public docs landing page URL.',
        example: 'https://developers.adp.com/',
        type: String,
        format: 'uri',
    }),
    IsOptional(),
    IsUrl({ require_protocol: true, protocols: ['http', 'https'] }),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lifecycle / readiness status. Defaults to GA when omitted.',
        enum: ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: ConnectorStatusENUM.BETA,
    }),
    IsOptional(),
    IsEnum(ConnectorStatusENUM),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User-facing message shown when status = DEPRECATED.',
        example: 'Use the ADP v2 connector instead.',
        type: String,
    }),
    IsOptional(),
    IsString(),
    MaxLength(4000),
    __metadata("design:type", String)
], CreateCatalogConnectorDTO.prototype, "deprecationNote", void 0);
/**
 * Catalog-admin WRITE contract for patching an existing catalog `Connector`.
 * Carries only the mutable presentation/lifecycle fields — `vendor`, `authType`,
 * and `allowedAuthTypes` are immutable post-create and intentionally absent, so
 * the {@link IsAuthTypeFirstAllowed} cross-field invariant has nothing to guard
 * here.
 *
 * UNWIRED as of 2026-08-15 for the same reason as {@link CreateCatalogConnectorDTO}
 * (connectordto-1-2): svc's catalog is read-only and no endpoint consumes this
 * DTO, so its validators are aspirational until a catalog-admin CRUD endpoint
 * lands.
 */
export class UpdateCatalogConnectorDTO {
    displayName;
    icon;
    docsUrl;
    status;
    deprecationNote;
}
__decorate([
    ApiPropertyOptional({
        description: 'New display name shown in the catalog UI.',
        example: 'ADP (Production)',
        type: String,
    }),
    IsOptional(),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "displayName", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lucide icon name or vendor logo identifier.',
        example: 'building-2',
        type: String,
    }),
    IsOptional(),
    IsString(),
    MaxLength(128),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "icon", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Public docs landing page URL.',
        example: 'https://developers.adp.com/',
        type: String,
        format: 'uri',
    }),
    IsOptional(),
    IsUrl({ require_protocol: true, protocols: ['http', 'https'] }),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "docsUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lifecycle / readiness status of the connector.',
        enum: ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        example: ConnectorStatusENUM.DEPRECATED,
    }),
    IsOptional(),
    IsEnum(ConnectorStatusENUM),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User-facing message shown when status = DEPRECATED.',
        example: 'Use the ADP v2 connector instead.',
        type: String,
    }),
    IsOptional(),
    IsString(),
    MaxLength(4000),
    __metadata("design:type", String)
], UpdateCatalogConnectorDTO.prototype, "deprecationNote", void 0);
