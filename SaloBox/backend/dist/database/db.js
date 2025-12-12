"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const pg_1 = require("pg");
const config_1 = require("../config/config");
const logger_1 = __importDefault(require("../utils/logger"));
class Database {
    pool;
    constructor() {
        this.pool = new pg_1.Pool({
            host: config_1.config.database.host,
            port: config_1.config.database.port,
            database: config_1.config.database.name,
            user: config_1.config.database.user,
            password: config_1.config.database.password,
            ssl: config_1.config.database.ssl,
            min: config_1.config.database.poolMin,
            max: config_1.config.database.poolMax,
        });
        this.pool.on('connect', () => {
            logger_1.default.info('Database connected');
        });
        this.pool.on('error', (err) => {
            logger_1.default.error('Database connection error:', err);
        });
    }
    async query(text, params) {
        const start = Date.now();
        try {
            const result = await this.pool.query(text, params);
            const duration = Date.now() - start;
            logger_1.default.debug('Executed query', { text, duration, rows: result.rowCount });
            return result;
        }
        catch (error) {
            logger_1.default.error('Query error:', { text, error });
            throw error;
        }
    }
    async getClient() {
        return await this.pool.connect();
    }
    async close() {
        await this.pool.end();
        logger_1.default.info('Database pool closed');
    }
}
exports.db = new Database();
//# sourceMappingURL=db.js.map