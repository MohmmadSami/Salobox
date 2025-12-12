import { Pool } from 'pg';
import { db } from '../database/db';
import { User, UserCreateInput } from '../types/user.types';

export class UserModel {
  static async create(userData: UserCreateInput & { passwordHash: string }): Promise<User> {
    const query = `
      INSERT INTO users (email, username, full_name, password_hash)
      VALUES ($1, $2, $3, $4)
      RETURNING id, email, username, full_name as "fullName", avatar, created_at as "createdAt", updated_at as "updatedAt"
    `;
    
    const values = [userData.email, userData.username, userData.fullName, userData.passwordHash];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async findByEmail(email: string): Promise<User | null> {
    const query = `
      SELECT id, email, username, full_name as "fullName", password_hash as "passwordHash", 
             avatar, created_at as "createdAt", updated_at as "updatedAt"
      FROM users WHERE email = $1
    `;
    
    const result = await db.query(query, [email]);
    return result.rows[0] || null;
  }

  static async findById(id: string): Promise<User | null> {
    const query = `
      SELECT id, email, username, full_name as "fullName", password_hash as "passwordHash",
             avatar, created_at as "createdAt", updated_at as "updatedAt"
      FROM users WHERE id = $1
    `;
    
    const result = await db.query(query, [id]);
    return result.rows[0] || null;
  }

  static async findByUsername(username: string): Promise<User | null> {
    const query = `
      SELECT id, email, username, full_name as "fullName", password_hash as "passwordHash",
             avatar, created_at as "createdAt", updated_at as "updatedAt"
      FROM users WHERE username = $1
    `;
    
    const result = await db.query(query, [username]);
    return result.rows[0] || null;
  }

  static async updateAvatar(userId: string, avatarUrl: string): Promise<void> {
    const query = 'UPDATE users SET avatar = $1, updated_at = NOW() WHERE id = $2';
    await db.query(query, [avatarUrl, userId]);
  }
}
