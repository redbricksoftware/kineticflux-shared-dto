import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { FlowDiagnosisStatusENUM } from '../shared/enums/flowDiagnosis.enum.js';
export declare class FlowDiagnosis {
    diagnosisId: string;
    ensureId(): void;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flowRunId: string;
    flowVersionId: string | null;
    errorSignature: string;
    status: FlowDiagnosisStatusENUM;
    failReason: string | null;
    summary: string | null;
    markdown: string | null;
    model: string | null;
    inputTokens: string | null;
    outputTokens: string | null;
    costUsd: string | null;
    standardFields: StandardFields;
}
