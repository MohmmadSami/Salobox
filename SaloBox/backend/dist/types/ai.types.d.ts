export interface ChatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
}
export interface ChatRequest {
    message: string;
    conversationHistory?: ChatMessage[];
}
export interface ChatResponse {
    message: string;
    movies?: any[];
    suggestions?: string[];
}
export interface SceneSearchRequest {
    description: string;
}
export interface RecommendationRequest {
    preferences?: {
        genres?: string[];
        minRating?: number;
        yearRange?: [number, number];
    };
    watchedMovies?: number[];
}
//# sourceMappingURL=ai.types.d.ts.map