import { Request, Response, NextFunction } from 'express';
import { aiService, ChatMessage } from '../services/ai.service';
import { successResponse } from '../utils/response';

export const processSceneDescription = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { description } = req.body;
    
    if (!description) {
      return successResponse(res, { message: 'Please provide a scene description' }, 'No description provided', 400);
    }

    const result = await aiService.processSceneDescription(description);
    
    return successResponse(res, result, 'Scene processed successfully');
  } catch (error) {
    next(error);
  }
};

export const chat = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { messages } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return successResponse(res, { message: 'Invalid messages format' }, 'Invalid request', 400);
    }

    const response = await aiService.chat(messages as ChatMessage[]);
    
    return successResponse(res, { message: response }, 'Chat response generated');
  } catch (error) {
    next(error);
  }
};

export const getRecommendations = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { preferences } = req.body;
    
    if (!preferences) {
      return successResponse(res, { message: 'Please provide your preferences' }, 'No preferences provided', 400);
    }

    const result = await aiService.getMovieRecommendations(preferences);
    
    return successResponse(res, result, 'Recommendations generated successfully');
  } catch (error) {
    next(error);
  }
};
