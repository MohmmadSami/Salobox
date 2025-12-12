"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("../config/config");
const db_1 = require("../database/db");
const errors_1 = require("../utils/errors");
const logger_1 = __importDefault(require("../utils/logger"));
class AuthService {
    async register(data) {
        const { email, username, password, fullName } = data;
        // Check if user exists
        const existingUser = await db_1.db.query('SELECT id FROM users WHERE email = $1 OR username = $2', [email, username]);
        if (existingUser.rows.length > 0) {
            throw new errors_1.ConflictError('User with this email or username already exists');
        }
        // Hash password
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        // Create user
        const result = await db_1.db.query(`INSERT INTO users (email, username, password_hash, full_name) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, email, username, full_name, avatar, created_at, updated_at`, [email, username, hashedPassword, fullName]);
        const user = this.mapUser(result.rows[0]);
        const token = this.generateToken({ userId: user.id, email: user.email });
        logger_1.default.info(`User registered: ${user.email}`);
        return { user, token };
    }
    async login(data) {
        const { email, password } = data;
        // Find user
        const result = await db_1.db.query('SELECT * FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            throw new errors_1.UnauthorizedError('Invalid credentials');
        }
        const userRow = result.rows[0];
        // Verify password
        const isValidPassword = await bcryptjs_1.default.compare(password, userRow.password_hash);
        if (!isValidPassword) {
            throw new errors_1.UnauthorizedError('Invalid credentials');
        }
        const user = this.mapUser(userRow);
        const token = this.generateToken({ userId: user.id, email: user.email });
        logger_1.default.info(`User logged in: ${user.email}`);
        return { user, token };
    }
    async getUserById(userId) {
        const result = await db_1.db.query('SELECT id, email, username, full_name, avatar, created_at, updated_at FROM users WHERE id = $1', [userId]);
        if (result.rows.length === 0) {
            throw new errors_1.NotFoundError('User not found');
        }
        return this.mapUser(result.rows[0]);
    }
    generateToken(payload) {
        return jsonwebtoken_1.default.sign(payload, config_1.config.jwt.secret, {
            expiresIn: '7d',
        });
    }
    verifyToken(token) {
        try {
            return jsonwebtoken_1.default.verify(token, config_1.config.jwt.secret);
        }
        catch (error) {
            throw new errors_1.UnauthorizedError('Invalid token');
        }
    }
    mapUser(row) {
        return {
            id: row.id,
            email: row.email,
            username: row.username,
            fullName: row.full_name,
            avatar: row.avatar,
            createdAt: row.created_at,
            updatedAt: row.updated_at,
        };
    }
}
exports.authService = new AuthService();
//# sourceMappingURL=auth.service.js.map