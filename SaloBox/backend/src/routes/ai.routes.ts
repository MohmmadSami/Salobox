import { Router } from 'express';
import { processSceneDescription, chat, getRecommendations } from '../controllers/ai.controller';
import { authenticate, optionalAuth } from '../middleware/auth.middleware';

const router = Router();

router.post('/scene-search', optionalAuth, processSceneDescription);
router.post('/chat', optionalAuth, chat);
router.post('/recommendations', optionalAuth, getRecommendations);

export default router;
