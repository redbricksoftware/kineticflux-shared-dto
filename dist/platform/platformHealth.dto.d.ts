import { HealthEntitySnapshotDTO } from './healthEntitySnapshot.dto.js';
import { HealthTransitionDTO } from './healthTransition.dto.js';
export declare class PlatformHealthSnapshotDTO {
    entities: HealthEntitySnapshotDTO[];
    recentTransitions: HealthTransitionDTO[];
}
