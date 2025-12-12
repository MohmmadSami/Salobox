import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config/config';
import { db } from '../database/db';
import { UnauthorizedError, ConflictError, NotFoundError } from '../utils/errors';
import logger from '../utils/logger';

export interface User {
  id: string;
  email: string;
  username: string;
  password?: string;
  fullName: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterData {
  email: string;
  username: string;
  password: string;
  fullName: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
}

class AuthService {
  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    const { email, username, password, fullName } = data;

    // Check if user exists
    const existingUser = await db.query(
      'SELECT id FROM users WHERE email = $1 OR username = $2',
      [email, username]
    );

    if (existingUser.rows.length > 0) {
      throw new ConflictError('User with this email or username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await db.query(
      `INSERT INTO users (email, username, password_hash, full_name) 
       VALUES ($1, $2, $3, $4) 
       RETURNING id, email, username, full_name, avatar, created_at, updated_at`,
      [email, username, hashedPassword, fullName]
    );

    const user = this.mapUser(result.rows[0]);
    const token = this.generateToken({ userId: user.id, email: user.email });

    logger.info(`User registered: ${user.email}`);

    return { user, token };
  }

  async login(data: LoginData): Promise<{ user: User; token: string }> {
    const { email, password } = data;

    // Find user
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const userRow = result.rows[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, userRow.password_hash);

    if (!isValidPassword) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const user = this.mapUser(userRow);
    const token = this.generateToken({ userId: user.id, email: user.email });

    logger.info(`User logged in: ${user.email}`);

    return { user, token };
  }

  async getUserById(userId: string): Promise<User> {
    const result = await db.query(
      'SELECT id, email, username, full_name, avatar, created_at, updated_at FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      throw new NotFoundError('User not found');
    }

    return this.mapUser(result.rows[0]);
  }

  generateToken(payload: TokenPayload): string {
    return jwt.sign(payload, config.jwt.secret, {
      expiresIn: '7d',
    });
  }

  verifyToken(token: string): TokenPayload {
    try {
      return jwt.verify(token, config.jwt.secret) as TokenPayload;
    } catch (error) {
      throw new UnauthorizedError('Invalid token');
    }
  }

  private mapUser(row: any): User {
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

export const authService = new AuthService();
