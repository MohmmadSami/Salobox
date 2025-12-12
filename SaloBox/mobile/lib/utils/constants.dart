class Constants {
  // App
  static const String appName = 'SaloBox';
  static const String appVersion = '1.0.0';

  // API
  static const String apiVersion = 'v1';

  // Storage Keys
  static const String tokenKey = 'auth_token';
  static const String userKey = 'user_data';
  static const String themeKey = 'theme_mode';

  // Pagination
  static const int defaultPageSize = 20;
  static const int maxPageSize = 100;

  // Cache
  static const Duration cacheExpiry = Duration(hours: 24);
  static const Duration shortCacheExpiry = Duration(minutes: 15);

  // Timeouts
  static const Duration apiTimeout = Duration(seconds: 30);
  static const Duration connectTimeout = Duration(seconds: 15);

  // Image Placeholders
  static const String moviePlaceholder = 'assets/images/movie_placeholder.png';
  static const String avatarPlaceholder = 'assets/images/avatar_placeholder.png';

  // Routes
  static const String splashRoute = '/';
  static const String loginRoute = '/login';
  static const String registerRoute = '/register';
  static const String homeRoute = '/home';
  static const String movieDetailRoute = '/movie-detail';
  static const String chatRoute = '/chat';
  static const String searchRoute = '/search';
  static const String profileRoute = '/profile';

  // Error Messages
  static const String networkError = 'Network error. Please check your connection.';
  static const String serverError = 'Server error. Please try again later.';
  static const String unknownError = 'An unknown error occurred.';
  static const String authError = 'Authentication failed. Please login again.';
}
