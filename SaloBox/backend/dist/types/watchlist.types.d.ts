export interface Watchlist {
    id: string;
    userId: string;
    movieId: number;
    addedAt: Date;
}
export interface Review {
    id: string;
    userId: string;
    movieId: number;
    rating: number;
    content?: string;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=watchlist.types.d.ts.map