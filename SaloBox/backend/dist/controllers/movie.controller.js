"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSimilarMovies = exports.getGenres = exports.getMoviesByGenre = exports.searchMovies = exports.getMovieDetails = exports.getTopRated = exports.getPopular = exports.getTrending = void 0;
const tmdb_service_1 = require("../services/tmdb.service");
const response_1 = require("../utils/response");
const getTrending = async (req, res, next) => {
    try {
        const { timeWindow = 'week', page = '1' } = req.query;
        const result = await tmdb_service_1.tmdbService.getTrending(timeWindow, parseInt(page, 10));
        return (0, response_1.paginatedResponse)(res, result.results, parseInt(page, 10), 20, result.totalPages * 20, 'Trending movies retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getTrending = getTrending;
const getPopular = async (req, res, next) => {
    try {
        const { page = '1' } = req.query;
        const result = await tmdb_service_1.tmdbService.getPopular(parseInt(page, 10));
        return (0, response_1.paginatedResponse)(res, result.results, parseInt(page, 10), 20, result.totalPages * 20, 'Popular movies retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getPopular = getPopular;
const getTopRated = async (req, res, next) => {
    try {
        const { page = '1' } = req.query;
        const result = await tmdb_service_1.tmdbService.getTopRated(parseInt(page, 10));
        return (0, response_1.paginatedResponse)(res, result.results, parseInt(page, 10), 20, result.totalPages * 20, 'Top rated movies retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getTopRated = getTopRated;
const getMovieDetails = async (req, res, next) => {
    try {
        const { id } = req.params;
        const movie = await tmdb_service_1.tmdbService.getMovieDetails(parseInt(id, 10));
        return (0, response_1.successResponse)(res, movie, 'Movie details retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getMovieDetails = getMovieDetails;
const searchMovies = async (req, res, next) => {
    try {
        const { query, page = '1' } = req.query;
        if (!query) {
            return (0, response_1.successResponse)(res, [], 'Search query is required', 400);
        }
        const result = await tmdb_service_1.tmdbService.searchMovies(query, parseInt(page, 10));
        return (0, response_1.paginatedResponse)(res, result.results, parseInt(page, 10), 20, result.totalPages * 20, 'Search results retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.searchMovies = searchMovies;
const getMoviesByGenre = async (req, res, next) => {
    try {
        const { genreId } = req.params;
        const { page = '1' } = req.query;
        const result = await tmdb_service_1.tmdbService.getMoviesByGenre(parseInt(genreId, 10), parseInt(page, 10));
        return (0, response_1.paginatedResponse)(res, result.results, parseInt(page, 10), 20, result.totalPages * 20, 'Movies by genre retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getMoviesByGenre = getMoviesByGenre;
const getGenres = async (req, res, next) => {
    try {
        const genres = await tmdb_service_1.tmdbService.getGenres();
        return (0, response_1.successResponse)(res, genres, 'Genres retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getGenres = getGenres;
const getSimilarMovies = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { page = '1' } = req.query;
        const result = await tmdb_service_1.tmdbService.getSimilarMovies(parseInt(id, 10), parseInt(page, 10));
        return (0, response_1.paginatedResponse)(res, result.results, parseInt(page, 10), 20, result.totalPages * 20, 'Similar movies retrieved');
    }
    catch (error) {
        next(error);
    }
};
exports.getSimilarMovies = getSimilarMovies;
//# sourceMappingURL=movie.controller.js.map