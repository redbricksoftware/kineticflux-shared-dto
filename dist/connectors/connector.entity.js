var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Unique } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorCategoryENUM } from '../shared/enums/connectorCategory.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
let Connector = class Connector {
    connectorId;
    vendor;
    displayName;
    category;
    icon;
    authType;
    allowedAuthTypes;
    docsUrl;
    status;
    deprecationNote;
    // WEB-QUAL-004: NOT a persisted column (no @Column). Whether this vendor's
    // CredentialSchemaDTO + (optional) testCredentials adapter are wired through
    // svc's ConnectorRegistryService, and therefore whether the in-canvas
    // Create-credential modal can render and submit them, is derived from that
    // registry's registration set — not stored per-row. Declared here (transient)
    // so a future svc read path can populate it as a real typed field (e.g.
    // `row.supportsInCanvasCreate = connectorRegistryService.has(row.vendor)`)
    // instead of the ad hoc structural-cast enrichment pattern this field's
    // sibling fix (WEB-ARCH-003, FlowRun.flowVersionNumber) explicitly moved away
    // from. Undefined until that svc-side population lands.
    supportsInCanvasCreate;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Catalog connector primary key (UUID v7).',
        example: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], Connector.prototype, "connectorId", void 0);
__decorate([
    ApiProperty({
        description: "Vendor slug, e.g. 'adp', 'slack'. Matches ComponentManifestDTO.vendor.",
        example: 'slack',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "vendor", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing display name shown in the catalog UI.',
        example: 'Slack',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "displayName", void 0);
__decorate([
    ApiProperty({
        description: 'Catalog grouping for the connector picker.',
        enum: ConnectorCategoryENUM,
        enumName: 'ConnectorCategoryENUM',
        example: ConnectorCategoryENUM.COMMUNICATIONS,
    }),
    Column({ type: 'enum', enum: ConnectorCategoryENUM, enumName: 'connectors_category_enum', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "category", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lucide icon name or vendor logo identifier; null if no icon is set.',
        example: 'slack',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Connector.prototype, "icon", void 0);
__decorate([
    ApiProperty({
        description: 'Default authentication scheme for this connector. For single-auth vendors this is the only value an instance can use. For multi-auth vendors (e.g. generic_http) it equals allowedAuthTypes[0] and serves as the catalog default; the resolver reads instance.authType when allowedAuthTypes.length > 1.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        example: ConnectorAuthTypeENUM.OAUTH2,
    }),
    Column({ type: 'enum', enum: ConnectorAuthTypeENUM, enumName: 'connectors_authtype_enum', nullable: false }),
    __metadata("design:type", String)
], Connector.prototype, "authType", void 0);
__decorate([
    ApiProperty({
        description: 'Auth schemes this connector permits per instance. Always non-empty. Single-auth vendors have one entry equal to authType; multi-auth vendors (e.g. generic_http) carry the full allowed set. The wizard renders an auth-method picker when length > 1.',
        enum: ConnectorAuthTypeENUM,
        enumName: 'ConnectorAuthTypeENUM',
        isArray: true,
        example: [ConnectorAuthTypeENUM.BOT_TOKEN],
    })
    // H8: no column DEFAULT. allowedAuthTypes must be explicitly supplied and is
    // always non-empty (CreateCatalogConnectorDTO enforces @ArrayMinSize(1)). The
    // former `default: []` silently allowed rows with no auth types. ConnectorSeed
    // supplies it on every row.
    ,
    Column({ type: 'text', array: true, nullable: false }),
    __metadata("design:type", Array)
], Connector.prototype, "allowedAuthTypes", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Public docs landing page URL; null if no docs are linked.',
        example: 'https://api.slack.com/',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Connector.prototype, "docsUrl", void 0);
__decorate([
    ApiProperty({
        description: 'Lifecycle / readiness status of the connector in the catalog. Defaults to GA.',
        enum: ConnectorStatusENUM,
        enumName: 'ConnectorStatusENUM',
        default: ConnectorStatusENUM.GA,
        example: ConnectorStatusENUM.GA,
    }),
    Column({ type: 'enum', enum: ConnectorStatusENUM, enumName: 'connectors_status_enum', nullable: false, default: ConnectorStatusENUM.GA }),
    __metadata("design:type", String)
], Connector.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Shown in UI when status = DEPRECATED; null otherwise.',
        example: 'Use the Slack v2 connector instead.',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Connector.prototype, "deprecationNote", void 0);
__decorate([
    ApiPropertyOptional({
        description: "Whether this vendor's credential schema is registered for the in-canvas " +
            'Create-credential modal (svc ConnectorRegistryService). NOT a persisted ' +
            'column — undefined until the read path that populates it runs.',
        type: Boolean,
        nullable: true,
    }),
    __metadata("design:type", Boolean)
], Connector.prototype, "supportsInCanvasCreate", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], Connector.prototype, "standardFields", void 0);
Connector = __decorate([
    Unique('UQ_connectors_vendor', ['vendor']),
    Entity('connectors')
], Connector);
export { Connector };
