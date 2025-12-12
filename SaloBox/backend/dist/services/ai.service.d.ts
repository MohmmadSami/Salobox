export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}
export interface ChatResponse {
    message: string;
    movies?: any[];
    suggestions?: string[];
}
declare class AIService {
    private genAI;
    private modelName;
    constructor();
    private getGenerationConfig;
    private extractText;
    processSceneDescription(description: string): Promise<ChatResponse>;
    chat(messages: ChatMessage[]): Promise<string>;
    getMovieRecommendations(preferences: string): Promise<ChatResponse>;
}
export declare const aiService: AIService;
export {};
//# sourceMappingURL=ai.service.d.ts.map