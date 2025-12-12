"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.tmdbService = void 0;
const axios_1 = __importDefault(require("axios"));
const config_1 = require("../config/config");
const redis_1 = require("../database/redis");
const logger_1 = __importDefault(require("../utils/logger"));
class TMDBService {
    apiKey;
    baseUrl;
    constructor() {
        this.apiKey = config_1.config.tmdb.apiKey;
        this.baseUrl = config_1.config.tmdb.baseUrl;
    }
    async request(endpoint, params = {}) {
        try {
            const response = await axios_1.default.get(`${this.baseUrl}${endpoint}`, {
                params: {
                    api_key: this.apiKey,
                    ...params,
                },
            });
            return response.data;
        }
        catch (error) {
            logger_1.default.error('TMDB API error:', error.message);
            throw error;
        }
    }
    async getTrending(timeWindow = 'week', page = 1) {
        const cacheKey = `trending:${timeWindow}:${page}`;
        const cached = await redis_1.redis.get(cacheKey);
        if (cached) {
            return JSON.parse(cached);
        }
        const data = await this.request(`/trending/movie/${timeWindow}`, { page });
        await redis_1.redis.set(cacheKey, JSON.stringify(data), 3600);
        return {
            results: data.results,
            totalPages: data.total_pages,
        };
    }
    async getPopular(page = 1) {
        const cacheKey = `popular:${page}`;
        const cached = await redis_1.redis.get(cacheKey);
        if (cached) {
            return JSON.parse(cached);
        }
        const data = await this.request('/movie/popular', { page });
        await redis_1.redis.set(cacheKey, JSON.stringify(data), 3600);
        return {
            results: data.results,
            totalPages: data.total_pages,
        };
    }
    async getTopRated(page = 1) {
        const cacheKey = `topRated:${page}`;
        const cached = await redis_1.redis.get(cacheKey);
        if (cached) {
            return JSON.parse(cached);
        }
        const data = await this.request('/movie/top_rated', { page });
        await redis_1.redis.set(cacheKey, JSON.stringify(data), 3600);
        return {
            results: data.results,
            totalPages: data.total_pages,
        };
    }
    async getMovieDetails(movieId) {
        const cacheKey = `movie:${movieId}`;
        const cached = await redis_1.redis.get(cacheKey);
        if (cached) {
            return JSON.parse(cached);
        }
        // Fetch movie details with credits (cast & crew)
        const [movieData, creditsData] = await Promise.all([
            this.request(`/movie/${movieId}`),
            this.request(`/movie/${movieId}/credits`)
        ]);
        // Combine movie data with cast and crew
        const movieDetails = {
            ...movieData,
            imdbId: movieData.imdb_id,
            cast: creditsData.cast?.slice(0, 20).map((person) => ({
                id: person.id,
                name: person.name,
                character: person.character,
                profilePath: person.profile_path,
            })) || [],
            crew: creditsData.crew?.filter((person) => ['Director', 'Producer', 'Writer', 'Screenplay'].includes(person.job)).slice(0, 10).map((person) => ({
                id: person.id,
                name: person.name,
                job: person.job,
                department: person.department,
                profilePath: person.profile_path,
            })) || [],
        };
        await redis_1.redis.set(cacheKey, JSON.stringify(movieDetails), 86400); // Cache for 24 hours
        return movieDetails;
    }
    async searchMovies(query, page = 1) {
        const data = await this.request('/search/movie', { query, page });
        return {
            results: data.results,
            totalPages: data.total_pages,
        };
    }
    async getMoviesByGenre(genreId, page = 1) {
        const data = await this.request('/discover/movie', {
            with_genres: genreId,
            page,
            sort_by: 'popularity.desc',
        });
        return {
            results: data.results,
            totalPages: data.total_pages,
        };
    }
    async getGenres() {
        const cacheKey = 'genres';
        const cached = await redis_1.redis.get(cacheKey);
        if (cached) {
            return JSON.parse(cached);
        }
        const data = await this.request('/genre/movie/list');
        await redis_1.redis.set(cacheKey, JSON.stringify(data.genres), 604800); // Cache for 7 days
        return data.genres;
    }
    async getSimilarMovies(movieId, page = 1) {
        const data = await this.request(`/movie/${movieId}/similar`, { page });
        return {
            results: data.results,
            totalPages: data.total_pages,
        };
    }
}
exports.tmdbService = new TMDBService();
//# sourceMappingURL=tmdb.service.js.map