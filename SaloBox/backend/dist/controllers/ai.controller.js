"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRecommendations = exports.chat = exports.processSceneDescription = void 0;
const ai_service_1 = require("../services/ai.service");
const response_1 = require("../utils/response");
const processSceneDescription = async (req, res, next) => {
    try {
        const { description } = req.body;
        if (!description) {
            return (0, response_1.successResponse)(res, { message: 'Please provide a scene description' }, 'No description provided', 400);
        }
        const result = await ai_service_1.aiService.processSceneDescription(description);
        return (0, response_1.successResponse)(res, result, 'Scene processed successfully');
    }
    catch (error) {
        next(error);
    }
};
exports.processSceneDescription = processSceneDescription;
const chat = async (req, res, next) => {
    try {
        const { messages } = req.body;
        if (!messages || !Array.isArray(messages)) {
            return (0, response_1.successResponse)(res, { message: 'Invalid messages format' }, 'Invalid request', 400);
        }
        const response = await ai_service_1.aiService.chat(messages);
        return (0, response_1.successResponse)(res, { message: response }, 'Chat response generated');
    }
    catch (error) {
        next(error);
    }
};
exports.chat = chat;
const getRecommendations = async (req, res, next) => {
    try {
        const { preferences } = req.body;
        if (!preferences) {
            return (0, response_1.successResponse)(res, { message: 'Please provide your preferences' }, 'No preferences provided', 400);
        }
        const result = await ai_service_1.aiService.getMovieRecommendations(preferences);
        return (0, response_1.successResponse)(res, result, 'Recommendations generated successfully');
    }
    catch (error) {
        next(error);
    }
};
exports.getRecommendations = getRecommendations;
//# sourceMappingURL=ai.controller.js.map