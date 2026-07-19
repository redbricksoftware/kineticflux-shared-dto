import { ApiProperty } from '@nestjs/swagger';
import { RunStatusENUM, RunTriggerENUM } from '../shared/enums/flowRun.enum.js';

/** Read-time preflight telling the UI which rerun actions are valid (spec D7). Never persisted. */
export class RerunOptionsDTO {
  @ApiProperty({ description: 'Run is terminal, kind=FULL, and its flow is not deleted' }) rerunnable!: boolean;
  @ApiProperty({ description: 'Original run stored non-empty inputs (offload marker counts as present)' }) hasOriginalInputs!: boolean;
  @ApiProperty({ description: 'Flow interface is callable with at least one required input' }) flowRequiresInput!: boolean;
  @ApiProperty({ description: "Original run's own version interface declares required inputs — gates versionMode ORIGINAL for inputMode NONE" }) flowRequiresInputOriginal!: boolean;
  @ApiProperty({ description: "Original run's flowVersionId differs from the flow's current publishedVersionId" }) versionDiffers!: boolean;
  @ApiProperty() flowDeleted!: boolean;
  @ApiProperty() flowPublished!: boolean;
}

/** One link of a rerun chain, oldest-first (spec D4). */
export class RunChainEntryDTO {
  @ApiProperty({ type: String, format: 'uuid' }) flowRunId!: string;
  @ApiProperty({ enum: RunStatusENUM, enumName: 'RunStatusENUM' }) status!: RunStatusENUM;
  @ApiProperty() enqueuedAt!: Date;
  @ApiProperty({ nullable: true, type: Date }) finishedAt!: Date | null;
  @ApiProperty({ enum: RunTriggerENUM, enumName: 'RunTriggerENUM' }) triggeredBy!: RunTriggerENUM;
}
