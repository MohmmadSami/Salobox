export interface Movie {
    id: number;
    title: string;
    overview: string;
    posterPath: string;
    backdropPath: string;
    releaseDate: string;
    voteAverage: number;
    voteCount: number;
    popularity: number;
    genreIds: number[];
    originalLanguage: string;
}
export interface Cast {
    id: number;
    name: string;
    character: string;
    profilePath: string | null;
}
export interface Crew {
    id: number;
    name: string;
    job: string;
    department: string;
    profilePath: string | null;
}
export interface MovieDetails extends Movie {
    runtime: number;
    genres: {
        id: number;
        name: string;
    }[];
    budget: number;
    revenue: number;
    tagline: string;
    status: string;
    imdbId?: string;
    cast?: Cast[];
    crew?: Crew[];
}
declare class TMDBService {
    private apiKey;
    private baseUrl;
    constructor();
    private request;
    getTrending(timeWindow?: 'day' | 'week', page?: number): Promise<{
        results: Movie[];
        totalPages: number;
    }>;
    getPopular(page?: number): Promise<{
        results: Movie[];
        totalPages: number;
    }>;
    getTopRated(page?: number): Promise<{
        results: Movie[];
        totalPages: number;
    }>;
    getMovieDetails(movieId: number): Promise<MovieDetails>;
    searchMovies(query: string, page?: number): Promise<{
        results: Movie[];
        totalPages: number;
    }>;
    getMoviesByGenre(genreId: number, page?: number): Promise<{
        results: Movie[];
        totalPages: number;
    }>;
    getGenres(): Promise<{
        id: number;
        name: string;
    }[]>;
    getSimilarMovies(movieId: number, page?: number): Promise<{
        results: Movie[];
        totalPages: number;
    }>;
}
export declare const tmdbService: TMDBService;
export {};
//# sourceMappingURL=tmdb.service.d.ts.map