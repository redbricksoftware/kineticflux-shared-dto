// shared-dto/src/platform/platformHealth.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { HealthEntitySnapshotDTO } from './healthEntitySnapshot.dto';
import { HealthTransitionDTO } from './healthTransition.dto';

export class PlatformHealthSnapshotDTO {
  @ApiProperty({ type: [HealthEntitySnapshotDTO], description: 'All entities, ordered by kind then displayName.' })
  entities: HealthEntitySnapshotDTO[];

  @ApiProperty({ type: [HealthTransitionDTO], description: 'Transitions from the last 24h, newest first, capped at 200.' })
  recentTransitions: HealthTransitionDTO[];
}
