"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redis = void 0;
const redis_1 = require("redis");
const config_1 = require("../config/config");
const logger_1 = __importDefault(require("../utils/logger"));
class RedisClient {
    client;
    isConnected = false;
    constructor() {
        this.client = (0, redis_1.createClient)({
            url: config_1.config.redis.url,
        });
        this.client.on('connect', () => {
            this.isConnected = true;
            logger_1.default.info('Redis connected');
        });
        this.client.on('error', (err) => {
            logger_1.default.error('Redis error:', err);
            this.isConnected = false;
        });
        this.connect();
    }
    async connect() {
        // Redis disabled for development
        logger_1.default.info('Redis disabled, running without cache');
        this.isConnected = false;
    }
    async get(key) {
        try {
            return await this.client.get(key);
        }
        catch (error) {
            logger_1.default.error('Redis GET error:', error);
            return null;
        }
    }
    async set(key, value, ttl) {
        try {
            if (ttl) {
                await this.client.setEx(key, ttl, value);
            }
            else {
                await this.client.set(key, value);
            }
        }
        catch (error) {
            logger_1.default.error('Redis SET error:', error);
        }
    }
    async del(key) {
        try {
            await this.client.del(key);
        }
        catch (error) {
            logger_1.default.error('Redis DEL error:', error);
        }
    }
    async exists(key) {
        try {
            const result = await this.client.exists(key);
            return result === 1;
        }
        catch (error) {
            logger_1.default.error('Redis EXISTS error:', error);
            return false;
        }
    }
    async close() {
        await this.client.quit();
        this.isConnected = false;
        logger_1.default.info('Redis connection closed');
    }
}
exports.redis = new RedisClient();
//# sourceMappingURL=redis.js.map