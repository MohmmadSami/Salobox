import axios from 'axios';
import { config } from '../config/config';
import { redis } from '../database/redis';
import logger from '../utils/logger';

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
  genres: { id: number; name: string }[];
  budget: number;
  revenue: number;
  tagline: string;
  status: string;
  imdbId?: string;
  cast?: Cast[];
  crew?: Crew[];
}

class TMDBService {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = config.tmdb.apiKey;
    this.baseUrl = config.tmdb.baseUrl;
  }

  private async request(endpoint: string, params: any = {}) {
    try {
      const response = await axios.get(`${this.baseUrl}${endpoint}`, {
        params: {
          api_key: this.apiKey,
          ...params,
        },
      });
      return response.data;
    } catch (error: any) {
      logger.error('TMDB API error:', error.message);
      throw error;
    }
  }

  async getTrending(timeWindow: 'day' | 'week' = 'week', page = 1): Promise<{ results: Movie[]; totalPages: number }> {
    const cacheKey = `trending:${timeWindow}:${page}`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const data = await this.request(`/trending/movie/${timeWindow}`, { page });
    await redis.set(cacheKey, JSON.stringify(data), 3600);

    return {
      results: data.results,
      totalPages: data.total_pages,
    };
  }

  async getPopular(page = 1): Promise<{ results: Movie[]; totalPages: number }> {
    const cacheKey = `popular:${page}`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const data = await this.request('/movie/popular', { page });
    await redis.set(cacheKey, JSON.stringify(data), 3600);

    return {
      results: data.results,
      totalPages: data.total_pages,
    };
  }

  async getTopRated(page = 1): Promise<{ results: Movie[]; totalPages: number }> {
    const cacheKey = `topRated:${page}`;
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const data = await this.request('/movie/top_rated', { page });
    await redis.set(cacheKey, JSON.stringify(data), 3600);

    return {
      results: data.results,
      totalPages: data.total_pages,
    };
  }

  async getMovieDetails(movieId: number): Promise<MovieDetails> {
    const cacheKey = `movie:${movieId}`;
    const cached = await redis.get(cacheKey);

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
      cast: creditsData.cast?.slice(0, 20).map((person: any) => ({
        id: person.id,
        name: person.name,
        character: person.character,
        profilePath: person.profile_path,
      })) || [],
      crew: creditsData.crew?.filter((person: any) => 
        ['Director', 'Producer', 'Writer', 'Screenplay'].includes(person.job)
      ).slice(0, 10).map((person: any) => ({
        id: person.id,
        name: person.name,
        job: person.job,
        department: person.department,
        profilePath: person.profile_path,
      })) || [],
    };

    await redis.set(cacheKey, JSON.stringify(movieDetails), 86400); // Cache for 24 hours

    return movieDetails;
  }

  async searchMovies(query: string, page = 1): Promise<{ results: Movie[]; totalPages: number }> {
    const data = await this.request('/search/movie', { query, page });
    return {
      results: data.results,
      totalPages: data.total_pages,
    };
  }

  async getMoviesByGenre(genreId: number, page = 1): Promise<{ results: Movie[]; totalPages: number }> {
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

  async getGenres(): Promise<{ id: number; name: string }[]> {
    const cacheKey = 'genres';
    const cached = await redis.get(cacheKey);

    if (cached) {
      return JSON.parse(cached);
    }

    const data = await this.request('/genre/movie/list');
    await redis.set(cacheKey, JSON.stringify(data.genres), 604800); // Cache for 7 days

    return data.genres;
  }

  async getSimilarMovies(movieId: number, page = 1): Promise<{ results: Movie[]; totalPages: number }> {
    const data = await this.request(`/movie/${movieId}/similar`, { page });
    return {
      results: data.results,
      totalPages: data.total_pages,
    };
  }
}

export const tmdbService = new TMDBService();
