import { Watchlist, Review } from '../types/watchlist.types';
export declare class WatchlistModel {
    static addToWatchlist(userId: string, movieId: number): Promise<Watchlist>;
    static removeFromWatchlist(userId: string, movieId: number): Promise<void>;
    static getUserWatchlist(userId: string): Promise<Watchlist[]>;
    static isInWatchlist(userId: string, movieId: number): Promise<boolean>;
}
export declare class ReviewModel {
    static create(userId: string, movieId: number, rating: number, content?: string): Promise<Review>;
    static update(reviewId: string, rating: number, content?: string): Promise<Review>;
    static delete(reviewId: string): Promise<void>;
    static getMovieReviews(movieId: number, limit?: number, offset?: number): Promise<Review[]>;
    static getUserReview(userId: string, movieId: number): Promise<Review | null>;
}
//# sourceMappingURL=watchlist.model.d.ts.map