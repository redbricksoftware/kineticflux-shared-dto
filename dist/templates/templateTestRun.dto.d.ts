import { GraphPayloadDTO } from './graphPayload.dto';
export declare class TestRunRequestDTO {
    templateId: string;
    graph: GraphPayloadDTO;
}
export declare class TestRunResponseDTO {
    runId: string;
    ephemeralFlowId: string;
}
