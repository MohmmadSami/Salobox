import { Router } from 'express';
import {
  getTrending,
  getPopular,
  getTopRated,
  getMovieDetails,
  searchMovies,
  getMoviesByGenre,
  getGenres,
  getSimilarMovies,
} from '../controllers/movie.controller';

const router = Router();

router.get('/trending', getTrending);
router.get('/popular', getPopular);
router.get('/top-rated', getTopRated);
router.get('/search', searchMovies);
router.get('/genres', getGenres);
router.get('/genre/:genreId', getMoviesByGenre);
router.get('/:id', getMovieDetails);
router.get('/:id/similar', getSimilarMovies);

export default router;
