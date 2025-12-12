import { Request, Response, NextFunction } from 'express';
import { tmdbService } from '../services/tmdb.service';
import { successResponse, paginatedResponse } from '../utils/response';

export const getTrending = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { timeWindow = 'week', page = '1' } = req.query;
    
    const result = await tmdbService.getTrending(
      timeWindow as 'day' | 'week',
      parseInt(page as string, 10)
    );

    return paginatedResponse(
      res,
      result.results,
      parseInt(page as string, 10),
      20,
      result.totalPages * 20,
      'Trending movies retrieved'
    );
  } catch (error) {
    next(error);
  }
};

export const getPopular = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = '1' } = req.query;
    
    const result = await tmdbService.getPopular(parseInt(page as string, 10));

    return paginatedResponse(
      res,
      result.results,
      parseInt(page as string, 10),
      20,
      result.totalPages * 20,
      'Popular movies retrieved'
    );
  } catch (error) {
    next(error);
  }
};

export const getTopRated = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page = '1' } = req.query;
    
    const result = await tmdbService.getTopRated(parseInt(page as string, 10));

    return paginatedResponse(
      res,
      result.results,
      parseInt(page as string, 10),
      20,
      result.totalPages * 20,
      'Top rated movies retrieved'
    );
  } catch (error) {
    next(error);
  }
};

export const getMovieDetails = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    
    const movie = await tmdbService.getMovieDetails(parseInt(id, 10));

    return successResponse(res, movie, 'Movie details retrieved');
  } catch (error) {
    next(error);
  }
};

export const searchMovies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { query, page = '1' } = req.query;
    
    if (!query) {
      return successResponse(res, [], 'Search query is required', 400);
    }

    const result = await tmdbService.searchMovies(query as string, parseInt(page as string, 10));

    return paginatedResponse(
      res,
      result.results,
      parseInt(page as string, 10),
      20,
      result.totalPages * 20,
      'Search results retrieved'
    );
  } catch (error) {
    next(error);
  }
};

export const getMoviesByGenre = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { genreId } = req.params;
    const { page = '1' } = req.query;
    
    const result = await tmdbService.getMoviesByGenre(
      parseInt(genreId, 10),
      parseInt(page as string, 10)
    );

    return paginatedResponse(
      res,
      result.results,
      parseInt(page as string, 10),
      20,
      result.totalPages * 20,
      'Movies by genre retrieved'
    );
  } catch (error) {
    next(error);
  }
};

export const getGenres = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const genres = await tmdbService.getGenres();

    return successResponse(res, genres, 'Genres retrieved');
  } catch (error) {
    next(error);
  }
};

export const getSimilarMovies = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const { page = '1' } = req.query;
    
    const result = await tmdbService.getSimilarMovies(
      parseInt(id, 10),
      parseInt(page as string, 10)
    );

    return paginatedResponse(
      res,
      result.results,
      parseInt(page as string, 10),
      20,
      result.totalPages * 20,
      'Similar movies retrieved'
    );
  } catch (error) {
    next(error);
  }
};
