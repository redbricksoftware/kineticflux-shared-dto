import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';
import { PostUsageDTO } from './usageEvent.dto.js';

/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export class PostAdminUsageDTO extends PostUsageDTO {
  @ApiProperty({
    description: 'Target organization id; required because admin auth has no implicit org.',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  orgId!: string;
}
