"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const compression_1 = __importDefault(require("compression"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const config_1 = require("./config/config");
const routes_1 = __importDefault(require("./routes"));
const error_middleware_1 = require("./middleware/error.middleware");
const logger_1 = __importDefault(require("./utils/logger"));
const db_1 = require("./database/db");
const redis_1 = require("./database/redis");
const app = (0, express_1.default)();
// Security middleware
app.use((0, helmet_1.default)({
    crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use((0, cors_1.default)({
    origin: '*', // Allow all origins for development
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
// Rate limiting
const limiter = (0, express_rate_limit_1.default)({
    windowMs: config_1.config.rateLimit.windowMs,
    max: config_1.config.rateLimit.maxRequests,
    message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);
// Body parsing middleware
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Compression middleware
app.use((0, compression_1.default)());
// Logging middleware
if (config_1.config.nodeEnv !== 'test') {
    app.use((0, morgan_1.default)('combined', {
        stream: { write: (message) => logger_1.default.info(message.trim()) },
    }));
}
// API routes
app.use('/api', routes_1.default);
// Error handling
app.use(error_middleware_1.notFoundHandler);
app.use(error_middleware_1.errorHandler);
const PORT = config_1.config.port;
const startServer = async () => {
    try {
        // Test database connection
        await db_1.db.query('SELECT NOW()');
        logger_1.default.info('Database connected successfully');
        // Test Redis connection (optional)
        try {
            await redis_1.redis.connect();
            logger_1.default.info('Redis connected successfully');
        }
        catch (error) {
            logger_1.default.warn('Redis not available, continuing without cache');
        }
        app.listen(PORT, () => {
            logger_1.default.info(`Server running on port ${PORT} in ${config_1.config.nodeEnv} mode`);
            logger_1.default.info(`API available at ${config_1.config.appUrl}/api`);
        });
    }
    catch (error) {
        logger_1.default.error('Failed to start server:', error);
        process.exit(1);
    }
};
// Graceful shutdown
process.on('SIGTERM', async () => {
    logger_1.default.info('SIGTERM received, shutting down gracefully...');
    await db_1.db.close();
    await redis_1.redis.close();
    process.exit(0);
});
process.on('SIGINT', async () => {
    logger_1.default.info('SIGINT received, shutting down gracefully...');
    await db_1.db.close();
    await redis_1.redis.close();
    process.exit(0);
});
startServer();
exports.default = app;
//# sourceMappingURL=server.js.map