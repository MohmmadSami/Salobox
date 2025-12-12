"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiService = void 0;
const generative_ai_1 = require("@google/generative-ai");
const config_1 = require("../config/config");
const tmdb_service_1 = require("./tmdb.service");
const logger_1 = __importDefault(require("../utils/logger"));
class AIService {
    genAI;
    modelName;
    constructor() {
        this.genAI = new generative_ai_1.GoogleGenerativeAI(config_1.config.gemini.apiKey);
        this.modelName = config_1.config.gemini.model || 'gemini-pro';
    }
    getGenerationConfig() {
        return {
            maxOutputTokens: config_1.config.gemini.maxTokens,
            temperature: config_1.config.gemini.temperature,
        };
    }
    extractText(result) {
        try {
            return result.response.text();
        }
        catch (e) {
            logger_1.default.error('Failed to extract Gemini text', e);
            return '';
        }
    }
    async processSceneDescription(description) {
        try {
            const prompt = `You are a movie expert assistant. A user described a movie scene: "${description}".

Your task:
1. Identify possible movies that match this scene description
2. Provide movie titles (be specific and accurate)
3. Explain why each movie matches

Format your response as:
MOVIES: [list of movie titles separated by |]
EXPLANATION: [brief explanation of matches]

If you're not sure, ask clarifying questions.`;
            const model = this.genAI.getGenerativeModel({ model: this.modelName });
            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: this.getGenerationConfig(),
            });
            const responseText = this.extractText(result);
            // Parse the response
            const moviesMatch = responseText.match(/MOVIES:\s*(.+)/);
            const explanationMatch = responseText.match(/EXPLANATION:\s*(.+)/);
            let movies = [];
            if (moviesMatch) {
                const movieTitles = moviesMatch[1].split('|').map((t) => t.trim());
                // Search for each movie
                for (const title of movieTitles.slice(0, 5)) {
                    try {
                        const searchResults = await tmdb_service_1.tmdbService.searchMovies(title, 1);
                        if (searchResults.results.length > 0) {
                            movies.push(searchResults.results[0]);
                        }
                    }
                    catch (error) {
                        logger_1.default.error(`Error searching for movie: ${title}`, error);
                    }
                }
            }
            return {
                message: explanationMatch ? explanationMatch[1] : responseText,
                movies: movies.length > 0 ? movies : undefined,
                suggestions: movies.length === 0
                    ? [
                        'Try describing the scene with more details',
                        'Mention any actors or characters you remember',
                        'Include the genre or time period',
                    ]
                    : undefined,
            };
        }
        catch (error) {
            logger_1.default.error('Gemini API error:', error?.message || error);
            throw new Error('Failed to process scene description');
        }
    }
    async chat(messages) {
        try {
            const systemContext = messages
                .filter((m) => m.role === 'system')
                .map((m) => m.content)
                .join('\n');
            const history = messages
                .filter((m) => m.role !== 'system')
                .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
            const model = this.genAI.getGenerativeModel({ model: this.modelName });
            let chat;
            if (history.length > 0) {
                chat = model.startChat({
                    history,
                    generationConfig: this.getGenerationConfig(),
                });
            }
            else {
                chat = model.startChat({ generationConfig: this.getGenerationConfig() });
            }
            const initialSystem = systemContext ||
                'You are a helpful movie expert assistant for SaloBox. Help users discover movies, answer questions about films, and provide recommendations.';
            // Send the last user message with system context prepended
            const userPrompt = `${initialSystem}\n\nUser: ${messages[messages.length - 1].content}`;
            const result = await chat.sendMessage(userPrompt);
            const text = this.extractText(result);
            return text || 'I apologize, I could not generate a response.';
        }
        catch (error) {
            logger_1.default.error('Gemini chat error:', error?.message || error);
            throw new Error('Failed to process chat message');
        }
    }
    async getMovieRecommendations(preferences) {
        try {
            const prompt = `Based on these preferences: "${preferences}", recommend 5 movies.

Format: MOVIES: [title1|title2|title3|title4|title5]
EXPLANATION: [why these movies match the preferences]`;
            const model = this.genAI.getGenerativeModel({ model: this.modelName });
            const result = await model.generateContent({
                contents: [{ role: 'user', parts: [{ text: prompt }] }],
                generationConfig: this.getGenerationConfig(),
            });
            const responseText = this.extractText(result);
            const moviesMatch = responseText.match(/MOVIES:\s*(.+)/);
            const explanationMatch = responseText.match(/EXPLANATION:\s*(.+)/);
            let movies = [];
            if (moviesMatch) {
                const movieTitles = moviesMatch[1].split('|').map((t) => t.trim());
                for (const title of movieTitles) {
                    try {
                        const searchResults = await tmdb_service_1.tmdbService.searchMovies(title, 1);
                        if (searchResults.results.length > 0) {
                            movies.push(searchResults.results[0]);
                        }
                    }
                    catch (error) {
                        logger_1.default.error(`Error searching for movie: ${title}`, error);
                    }
                }
            }
            return {
                message: explanationMatch ? explanationMatch[1] : responseText,
                movies: movies.length > 0 ? movies : undefined,
            };
        }
        catch (error) {
            logger_1.default.error('Gemini recommendations error:', error?.message || error);
            throw new Error('Failed to get recommendations');
        }
    }
}
exports.aiService = new AIService();
//# sourceMappingURL=ai.service.js.map