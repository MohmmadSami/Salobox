"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const db_1 = require("../database/db");
class UserModel {
    static async create(userData) {
        const query = `
      INSERT INTO users (email, username, full_name, password_hash)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, username, full_name as "fullName", avatar, created_at as "createdAt", updated_at as "updatedAt"
    `;
        const values = [userData.email, userData.username, userData.fullName, userData.passwordHash];
        const result = await db_1.db.query(query, values);
        return result.rows[0];
    }
    static async findByEmail(email) {
        const query = `
      SELECT id, email, username, full_name as "fullName", password_hash as "passwordHash", 
             avatar, created_at as "createdAt", updated_at as "updatedAt"
      FROM users WHERE email = $1
    `;
        const result = await db_1.db.query(query, [email]);
        return result.rows[0] || null;
    }
    static async findById(id) {
        const query = `
      SELECT id, email, username, full_name as "fullName", password_hash as "passwordHash",
             avatar, created_at as "createdAt", updated_at as "updatedAt"
      FROM users WHERE id = $1
    `;
        const result = await db_1.db.query(query, [id]);
        return result.rows[0] || null;
    }
    static async findByUsername(username) {
        const query = `
      SELECT id, email, username, full_name as "fullName", password_hash as "passwordHash",
             avatar, created_at as "createdAt", updated_at as "updatedAt"
      FROM users WHERE username = $1
    `;
        const result = await db_1.db.query(query, [username]);
        return result.rows[0] || null;
    }
    static async updateAvatar(userId, avatarUrl) {
        const query = 'UPDATE users SET avatar = $1, updated_at = NOW() WHERE id = $2';
        await db_1.db.query(query, [avatarUrl, userId]);
    }
}
exports.UserModel = UserModel;
//# sourceMappingURL=user.model.js.map