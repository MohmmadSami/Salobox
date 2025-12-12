"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const movie_controller_1 = require("../controllers/movie.controller");
const router = (0, express_1.Router)();
router.get('/trending', movie_controller_1.getTrending);
router.get('/popular', movie_controller_1.getPopular);
router.get('/top-rated', movie_controller_1.getTopRated);
router.get('/search', movie_controller_1.searchMovies);
router.get('/genres', movie_controller_1.getGenres);
router.get('/genre/:genreId', movie_controller_1.getMoviesByGenre);
router.get('/:id', movie_controller_1.getMovieDetails);
router.get('/:id/similar', movie_controller_1.getSimilarMovies);
exports.default = router;
//# sourceMappingURL=movie.routes.js.map