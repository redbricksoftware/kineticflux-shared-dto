var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { User } from './user.entity.js';
let RefreshTokenSession = class RefreshTokenSession {
    refreshTokenSessionId;
    // Indexed sha256(jti) digest — never serialized in responses. Replaces the
    // previous bcrypt(jti) column which forced refresh validation into an
    // O(N×bcrypt) loop over every session for the user (60s+ on a hot test DB).
    // sha256 is one-way + collision-free for the JTI's 122 bits of entropy, so
    // the security property is preserved: even with the DB dumped, the JTI
    // cannot be recovered to forge a refresh-token cookie.
    jtiSha256;
    platform;
    deviceInfo;
    lastUsed;
    expiresAt;
    user;
    // M16: a real, writable @Column (was a read-only @RelationId). The physical
    // `userId` FK column is the same one the @JoinColumn above binds to, so this
    // is ORM-metadata-only — no DDL change. Mirrors the RolePermission house
    // pattern and lets the auth service set/filter userId directly.
    userId;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Stable UUID for this refresh-token session.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "refreshTokenSessionId", void 0);
__decorate([
    ApiHideProperty(),
    Index({ unique: true }),
    Column({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "jtiSha256", void 0);
__decorate([
    ApiProperty({
        description: 'Client platform identifier ("web", "ios", "android", etc.).',
        example: 'web',
        type: String,
    }),
    Column({ type: 'varchar', length: 16, nullable: false, default: 'web' }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "platform", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Free-form device/user-agent description, capped at 512 chars.',
        example: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/124',
        type: String,
    }),
    Column({ type: 'varchar', length: 512, nullable: true }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "deviceInfo", void 0);
__decorate([
    ApiProperty({
        description: 'Last time this session was used to refresh an access token.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    Column({ type: 'timestamptz', nullable: false, default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], RefreshTokenSession.prototype, "lastUsed", void 0);
__decorate([
    ApiProperty({
        description: 'When this session expires and must re-authenticate.',
        example: '2026-06-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    })
    // M2: backs the expiry reaper (DELETE WHERE expiresAt < now()); without it the
    // sweep seq-scans every live session row.
    ,
    Index('idx_refresh_token_sessions_expires_at'),
    Column({ type: 'timestamptz', nullable: false }),
    __metadata("design:type", Date)
], RefreshTokenSession.prototype, "expiresAt", void 0);
__decorate([
    ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], RefreshTokenSession.prototype, "user", void 0);
__decorate([
    ApiProperty({
        description: 'UUID of the user who owns this session.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    Index('idx_refresh_token_sessions_user_id'),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "userId", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], RefreshTokenSession.prototype, "standardFields", void 0);
RefreshTokenSession = __decorate([
    Entity('refresh_token_sessions')
], RefreshTokenSession);
export { RefreshTokenSession };
