export declare class CreateAgentDto {
    name: string;
    description?: string;
    egressIpAllowlist?: string[];
}
declare const UpdateAgentDto_base: import("@nestjs/common").Type<Partial<CreateAgentDto>>;
/**
 * Patch DTO for an existing agent. All fields from CreateAgentDto are optional;
 * identity is the agent's server-assigned UUID (path param), not any DTO field.
 */
export declare class UpdateAgentDto extends UpdateAgentDto_base {
}
export {};
