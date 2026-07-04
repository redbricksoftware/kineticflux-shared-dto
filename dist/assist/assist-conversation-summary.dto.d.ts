/** One row in the org Assist history pane (GET /organizations/:orgId/assist/conversations). */
export declare class AssistConversationSummaryDTO {
    id: string;
    title: string | null;
    updatedAt: string;
}
export declare class ListOrgAssistConversationsResponseDTO {
    items: AssistConversationSummaryDTO[];
    nextCursor: string | null;
}
