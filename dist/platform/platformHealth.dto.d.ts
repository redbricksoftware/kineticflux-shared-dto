import { HealthEntitySnapshotDTO } from './healthEntitySnapshot.dto';
import { HealthTransitionDTO } from './healthTransition.dto';
export declare class PlatformHealthSnapshotDTO {
    entities: HealthEntitySnapshotDTO[];
    recentTransitions: HealthTransitionDTO[];
}
