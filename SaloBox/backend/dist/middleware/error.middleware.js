"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.notFoundHandler = exports.errorHandler = void 0;
const errors_1 = require("../utils/errors");
const response_1 = require("../utils/response");
const logger_1 = __importDefault(require("../utils/logger"));
const errorHandler = (err, req, res, next) => {
    if (err instanceof errors_1.ApiError) {
        logger_1.default.error(`API Error: ${err.message}`, {
            statusCode: err.statusCode,
            path: req.path,
            method: req.method,
        });
        return (0, response_1.errorResponse)(res, err.message, err.statusCode);
    }
    logger_1.default.error('Unexpected error:', {
        error: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
    });
    return (0, response_1.errorResponse)(res, 'Internal server error', 500, err.message);
};
exports.errorHandler = errorHandler;
const notFoundHandler = (req, res) => {
    return (0, response_1.errorResponse)(res, `Route ${req.originalUrl} not found`, 404);
};
exports.notFoundHandler = notFoundHandler;
//# sourceMappingURL=error.middleware.js.map