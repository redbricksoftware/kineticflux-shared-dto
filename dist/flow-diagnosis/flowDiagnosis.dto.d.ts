import { FlowDiagnosis } from './flowDiagnosis.entity.js';
export declare class RunDiagnosisResponseDTO {
    relation: 'OWN' | 'LATEST_FOR_FLOW';
    diagnosis: FlowDiagnosis;
}
