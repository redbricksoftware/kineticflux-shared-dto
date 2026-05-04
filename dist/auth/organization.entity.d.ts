import { RunPriorityTierENUM } from '../shared/enums/flowRun.enum';
import { AssistModeENUM } from '../shared/enums/assistMode.enum';
import { StandardFields } from '../shared/models/standardField.entity';
export declare class Organization {
    organizationId: string;
    name: string;
    slug: string;
    isActive: boolean;
    runsMaxConcurrent: number;
    runsPriorityTier: RunPriorityTierENUM;
    assistMode: AssistModeENUM;
    standardFields: StandardFields;
}
