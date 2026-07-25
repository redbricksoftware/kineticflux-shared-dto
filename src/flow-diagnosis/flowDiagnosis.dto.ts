import { ApiProperty } from '@nestjs/swagger';
import { FlowDiagnosis } from './flowDiagnosis.entity.js';

export class RunDiagnosisResponseDTO {
  @ApiProperty({ description: "Whether the returned diagnosis belongs to the requested run directly, or is the flow's most recent diagnosis returned as a fallback", enum: ['OWN', 'LATEST_FOR_FLOW'] })
  relation!: 'OWN' | 'LATEST_FOR_FLOW';

  @ApiProperty({ description: 'The diagnosis itself', type: () => FlowDiagnosis })
  diagnosis!: FlowDiagnosis;
}
