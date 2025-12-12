import 'package:flutter/foundation.dart';
import '../models/movie.dart';
import '../services/movie_service.dart';

class MovieProvider with ChangeNotifier {
  final MovieService _movieService = MovieService.instance;

  List<Movie> _trendingMovies = [];
  List<Movie> _popularMovies = [];
  List<Movie> _topRatedMovies = [];
  List<Genre> _genres = [];
  
  bool _isLoadingTrending = false;
  bool _isLoadingPopular = false;
  bool _isLoadingTopRated = false;
  bool _isLoadingGenres = false;
  
  String? _error;

  List<Movie> get trendingMovies => _trendingMovies;
  List<Movie> get popularMovies => _popularMovies;
  List<Movie> get topRatedMovies => _topRatedMovies;
  List<Genre> get genres => _genres;
  
  bool get isLoadingTrending => _isLoadingTrending;
  bool get isLoadingPopular => _isLoadingPopular;
  bool get isLoadingTopRated => _isLoadingTopRated;
  bool get isLoadingGenres => _isLoadingGenres;
  
  String? get error => _error;

  Future<void> loadTrendingMovies() async {
    _isLoadingTrending = true;
    _error = null;
    notifyListeners();

    try {
      _trendingMovies = await _movieService.getTrending();
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoadingTrending = false;
      notifyListeners();
    }
  }

  Future<void> loadPopularMovies() async {
    _isLoadingPopular = true;
    _error = null;
    notifyListeners();

    try {
      _popularMovies = await _movieService.getPopular();
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoadingPopular = false;
      notifyListeners();
    }
  }

  Future<void> loadTopRatedMovies() async {
    _isLoadingTopRated = true;
    _error = null;
    notifyListeners();

    try {
      _topRatedMovies = await _movieService.getTopRated();
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoadingTopRated = false;
      notifyListeners();
    }
  }

  Future<void> loadGenres() async {
    _isLoadingGenres = true;
    _error = null;
    notifyListeners();

    try {
      _genres = await _movieService.getGenres();
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoadingGenres = false;
      notifyListeners();
    }
  }

  Future<List<Movie>> searchMovies(String query) async {
    try {
      return await _movieService.searchMovies(query);
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return [];
    }
  }

  Future<MovieDetails?> getMovieDetails(int movieId) async {
    try {
      return await _movieService.getMovieDetails(movieId);
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return null;
    }
  }

  Future<List<Movie>> getSimilarMovies(int movieId) async {
    try {
      return await _movieService.getSimilarMovies(movieId);
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return [];
    }
  }

  void clearError() {
    _error = null;
    notifyListeners();
  }
}
