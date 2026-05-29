import { ComponentAIMetadataSourceENUM } from './component-ai-metadata-source.enum.js';
export declare class ComponentAIMetadataRowDTO {
    componentId: string;
    /** null when isOrphan === true (manifest no longer registers this componentId). */
    displayName: string | null;
    /** null when isOrphan === true. */
    category: string | null;
    aiSummary: string | null;
    aiSystemPromptNotes: string | null;
    summarySource: ComponentAIMetadataSourceENUM;
    notesSource: ComponentAIMetadataSourceENUM;
    isOrphan: boolean;
}
