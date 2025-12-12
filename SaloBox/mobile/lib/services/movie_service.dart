import 'api_service.dart';
import '../models/movie.dart';
import '../config/app_config.dart';

class MovieService {
  static final MovieService _instance = MovieService._internal();
  factory MovieService() => _instance;
  MovieService._internal();

  static MovieService get instance => _instance;
  final ApiService _apiService = ApiService();

  Future<List<Movie>> getTrending({int page = 1}) async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/trending',
      queryParams: {'page': page},
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Movie.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to load trending movies');
  }

  Future<List<Movie>> getPopular({int page = 1}) async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/popular',
      queryParams: {'page': page},
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Movie.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to load popular movies');
  }

  Future<List<Movie>> getTopRated({int page = 1}) async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/top-rated',
      queryParams: {'page': page},
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Movie.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to load top rated movies');
  }

  Future<MovieDetails> getMovieDetails(int movieId) async {
    final response = await _apiService.get<Map<String, dynamic>>(
      '/movies/$movieId',
      fromJson: (data) => data as Map<String, dynamic>,
    );

    if (response.success && response.data != null) {
      return MovieDetails.fromJson(response.data!);
    }
    throw Exception(response.error ?? 'Failed to load movie details');
  }

  Future<List<Movie>> searchMovies(String query, {int page = 1}) async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/search',
      queryParams: {'query': query, 'page': page},
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Movie.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to search movies');
  }

  Future<List<Movie>> getMoviesByGenre(int genreId, {int page = 1}) async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/genre/',
      queryParams: {'page': page},
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Movie.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to load movies by genre');
  }

  Future<List<Genre>> getGenres() async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/genres',
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Genre.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to load genres');
  }

  Future<List<Movie>> getSimilarMovies(int movieId) async {
    final response = await _apiService.get<List<dynamic>>(
      '/movies/$movieId/similar',
      fromJson: (data) => data as List<dynamic>,
    );

    if (response.success && response.data != null) {
      return response.data!
          .map((json) => Movie.fromJson(json as Map<String, dynamic>))
          .toList();
    }
    throw Exception(response.error ?? 'Failed to load similar movies');
  }
}
