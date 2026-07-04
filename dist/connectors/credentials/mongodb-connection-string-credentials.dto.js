var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, Length, registerDecorator, ValidatorConstraint, } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { isLiteralHostBlocked } from '../../network/hostnameGuard.js';
/**
 * Extract the bare hostname from one `host[:port]` token of a MongoDB URI host
 * list. Handles bracketed IPv6 (`[::1]:27017` -> `::1`), bare IPv6 (2+ colons,
 * no brackets -> whole token), and the common `host:port` form.
 */
function extractMongoHost(hostPort) {
    const h = hostPort.trim().toLowerCase();
    if (h.startsWith('[')) {
        const end = h.indexOf(']');
        return end === -1 ? h.slice(1) : h.slice(1, end);
    }
    // A bare IPv6 literal (2+ colons, no brackets) carries no port — the whole
    // token is the host.
    if ((h.match(/:/g) ?? []).length >= 2)
        return h;
    const colon = h.indexOf(':');
    return colon === -1 ? h : h.slice(0, colon);
}
/**
 * DTO-SEC-015: `connectionString` is a full `mongodb://` / `mongodb+srv://` URI
 * that can embed credentials and target ANY host — including loopback/RFC-1918/
 * IMDS literals (`mongodb://user:pass@127.0.0.1/`) and, via `+srv`, arbitrary
 * DNS-SRV names. This SYNCHRONOUS validator adds the same DTO-layer
 * defense-in-depth the URL-bearing connectors get from `@IsPublicUrl`:
 *   - allowlists the `mongodb` / `mongodb+srv` schemes (rejects `http`, `file`,
 *     `gopher`, etc.), and
 *   - rejects any literal private/loopback/link-local/IMDS host (including
 *     decimal/hex/octal numeric encodings) in the URI's host list.
 *
 * It CANNOT do DNS resolution, so a public NAME that resolves to a private IP
 * (or an SRV name) is accepted here and must still be guarded at connect time
 * by the runner's `assertPublicUrlAsync`/host-resolution path.
 */
let IsPublicMongoConnectionStringConstraint = class IsPublicMongoConnectionStringConstraint {
    validate(value, _args) {
        if (typeof value !== 'string' || value.length === 0)
            return false;
        const schemeMatch = /^(mongodb(?:\+srv)?):\/\/(.*)$/is.exec(value);
        if (!schemeMatch)
            return false; // scheme not in the allowlist
        const authority = schemeMatch[2].split(/[/?#]/, 1)[0] ?? '';
        // Drop userinfo (`user:pass@`); the host list is after the LAST '@'.
        const at = authority.lastIndexOf('@');
        const hostSection = at === -1 ? authority : authority.slice(at + 1);
        if (hostSection.length === 0)
            return false;
        for (const token of hostSection.split(',')) {
            const host = extractMongoHost(token);
            if (host.length === 0)
                return false;
            if (isLiteralHostBlocked(host))
                return false;
        }
        return true;
    }
    defaultMessage(_args) {
        return 'connectionString must be a mongodb:// or mongodb+srv:// URI targeting a public host (no private/loopback/metadata IP addresses)';
    }
};
IsPublicMongoConnectionStringConstraint = __decorate([
    ValidatorConstraint({ name: 'isPublicMongoConnectionString', async: false })
], IsPublicMongoConnectionStringConstraint);
function IsPublicMongoConnectionString(validationOptions) {
    return (object, propertyName) => registerDecorator({
        target: object.constructor,
        propertyName,
        options: validationOptions,
        validator: IsPublicMongoConnectionStringConstraint,
    });
}
/**
 * Credentials for a MongoDB ConnectorInstance
 * (authType=MONGODB_CONNECTION_STRING).
 *
 * Two-field shape: connectionString (Vault) + optional database (metadata).
 * The connectionString is the full MongoDB URI
 * (e.g. `mongodb+srv://user:pass@cluster.mongodb.net/mydb`).
 * The database field, when set, overrides the database segment of the URI
 * so the same credential can target a different logical database.
 *
 * Field classification (metadata vs Vault — splitCredsByClassification):
 *   - connectionString → Vault (password-typed secret)
 *   - database         → metadata (text-typed, non-secret)
 *
 * Resolved envelope:
 * `{ authType: 'MONGODB_CONNECTION_STRING', creds: { connectionString, database? } }`.
 *
 * Audit ref: 2026-05-29-runner-connectors-security.md [CRITICAL]
 */
export class MongoDbConnectionStringCredentialsDTO {
    connectionString;
    database;
}
__decorate([
    ApiProperty({
        description: 'MongoDB connection URI. Stored as a secret. Supports Atlas (mongodb+srv://) and self-hosted (mongodb://) URIs.',
        example: 'mongodb+srv://user:pass@cluster.mongodb.net/mydb',
    }),
    IsString(),
    Length(1, 2048),
    IsPublicMongoConnectionString(),
    __metadata("design:type", String)
], MongoDbConnectionStringCredentialsDTO.prototype, "connectionString", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Default database name. Overrides the database in the connection string when provided.',
        example: 'production',
    }),
    IsOptional(),
    IsString(),
    Length(1, 128),
    __metadata("design:type", String)
], MongoDbConnectionStringCredentialsDTO.prototype, "database", void 0);
