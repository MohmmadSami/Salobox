"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ai_controller_1 = require("../controllers/ai.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post('/scene-search', auth_middleware_1.optionalAuth, ai_controller_1.processSceneDescription);
router.post('/chat', auth_middleware_1.optionalAuth, ai_controller_1.chat);
router.post('/recommendations', auth_middleware_1.optionalAuth, ai_controller_1.getRecommendations);
exports.default = router;
//# sourceMappingURL=ai.routes.js.map