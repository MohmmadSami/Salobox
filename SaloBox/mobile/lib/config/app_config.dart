class AppConfig {
  static const String appName = 'SaloBox';
  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://127.0.0.1:3000/api',
  );
  static const String tmdbImageBaseUrl = 'https://image.tmdb.org/t/p/';
  
  // Gemini AI Configuration
  static const String geminiApiKey = String.fromEnvironment(
    'GEMINI_API_KEY',
    defaultValue: 'AIzaSyBp56eQhjIxBKRJP3DBpkPW4NyVeYBZRow',
  );
  
  // Image sizes
  static const String posterSizeSmall = 'w185';
  static const String posterSizeMedium = 'w342';
  static const String posterSizeLarge = 'w500';
  static const String backdropSizeSmall = 'w300';
  static const String backdropSizeMedium = 'w780';
  static const String backdropSizeLarge = 'w1280';
  
  // API endpoints
  static const String authEndpoint = '/auth';
  static const String moviesEndpoint = '/movies';
  static const String aiEndpoint = '/ai';
  static const String watchlistEndpoint = '/watchlist';
  
  // Timeouts
  static const Duration connectTimeout = Duration(seconds: 30);
  static const Duration receiveTimeout = Duration(seconds: 30);
  
  // Pagination
  static const int defaultPageSize = 20;
  
  // Cache
  static const Duration cacheExpiry = Duration(hours: 24);
}
