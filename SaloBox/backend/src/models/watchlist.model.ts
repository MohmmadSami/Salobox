import { db } from '../database/db';
import { Watchlist, Review } from '../types/watchlist.types';

export class WatchlistModel {
  static async addToWatchlist(userId: string, movieId: number): Promise<Watchlist> {
    const query = `
      INSERT INTO watchlist (user_id, movie_id)
      VALUES ($1, $2)
      ON CONFLICT (user_id, movie_id) DO NOTHING
      RETURNING id, user_id as "userId", movie_id as "movieId", added_at as "addedAt"
    `;
    
    const result = await db.query(query, [userId, movieId]);
    return result.rows[0];
  }

  static async removeFromWatchlist(userId: string, movieId: number): Promise<void> {
    const query = 'DELETE FROM watchlist WHERE user_id = $1 AND movie_id = $2';
    await db.query(query, [userId, movieId]);
  }

  static async getUserWatchlist(userId: string): Promise<Watchlist[]> {
    const query = `
      SELECT id, user_id as "userId", movie_id as "movieId", added_at as "addedAt"
      FROM watchlist
      WHERE user_id = $1
      ORDER BY added_at DESC
    `;
    
    const result = await db.query(query, [userId]);
    return result.rows;
  }

  static async isInWatchlist(userId: string, movieId: number): Promise<boolean> {
    const query = 'SELECT EXISTS(SELECT 1 FROM watchlist WHERE user_id = $1 AND movie_id = $2)';
    const result = await db.query(query, [userId, movieId]);
    return result.rows[0].exists;
  }
}

export class ReviewModel {
  static async create(userId: string, movieId: number, rating: number, content?: string): Promise<Review> {
    const query = `
      INSERT INTO reviews (user_id, movie_id, rating, content)
      VALUES ($1, $2, $3, $4)
      RETURNING id, user_id as "userId", movie_id as "movieId", rating, content, 
                created_at as "createdAt", updated_at as "updatedAt"
    `;
    
    const values = [userId, movieId, rating, content || null];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async update(reviewId: string, rating: number, content?: string): Promise<Review> {
    const query = `
      UPDATE reviews 
      SET rating = $1, content = $2, updated_at = NOW()
      WHERE id = $3
      RETURNING id, user_id as "userId", movie_id as "movieId", rating, content,
                created_at as "createdAt", updated_at as "updatedAt"
    `;
    
    const result = await db.query(query, [rating, content || null, reviewId]);
    return result.rows[0];
  }

  static async delete(reviewId: string): Promise<void> {
    const query = 'DELETE FROM reviews WHERE id = $1';
    await db.query(query, [reviewId]);
  }

  static async getMovieReviews(movieId: number, limit = 10, offset = 0): Promise<Review[]> {
    const query = `
      SELECT r.id, r.user_id as "userId", r.movie_id as "movieId", r.rating, r.content,
             r.created_at as "createdAt", r.updated_at as "updatedAt",
             u.username, u.avatar
      FROM reviews r
      JOIN users u ON r.user_id = u.id
      WHERE r.movie_id = $1
      ORDER BY r.created_at DESC
      LIMIT $2 OFFSET $3
    `;
    
    const result = await db.query(query, [movieId, limit, offset]);
    return result.rows;
  }

  static async getUserReview(userId: string, movieId: number): Promise<Review | null> {
    const query = `
      SELECT id, user_id as "userId", movie_id as "movieId", rating, content,
             created_at as "createdAt", updated_at as "updatedAt"
      FROM reviews
      WHERE user_id = $1 AND movie_id = $2
    `;
    
    const result = await db.query(query, [userId, movieId]);
    return result.rows[0] || null;
  }
}
