import 'api_service.dart';
import '../models/user.dart';

class AuthService {
  static final AuthService _instance = AuthService._internal();
  factory AuthService() => _instance;
  AuthService._internal();

  static AuthService get instance => _instance;
  final ApiService _apiService = ApiService();

  Future<Map<String, dynamic>> login({
    required String email,
    required String password,
  }) async {
    try {
      final response = await _apiService.post<Map<String, dynamic>>(
        '/auth/login',
        body: {
          'email': email,
          'password': password,
        },
        requiresAuth: false,
        fromJson: (data) => data as Map<String, dynamic>,
      );

      if (!response.success || response.data == null) {
        throw Exception(response.error ?? 'Login failed');
      }

      final token = response.data!['token'] as String;
      final user = User.fromJson(response.data!['user'] as Map<String, dynamic>);

      _apiService.setToken(token);

      return {
        'token': token,
        'user': user,
      };
    } catch (e) {
      throw Exception('Login failed: ${e.toString()}');
    }
  }

  Future<Map<String, dynamic>> register({
    required String email,
    required String username,
    required String fullName,
    required String password,
  }) async {
    try {
      final response = await _apiService.post<Map<String, dynamic>>(
        '/auth/register',
        body: {
          'email': email,
          'username': username,
          'fullName': fullName,
          'password': password,
        },
        requiresAuth: false,
        fromJson: (data) => data as Map<String, dynamic>,
      );

      if (!response.success || response.data == null) {
        throw Exception(response.error ?? 'Registration failed');
      }

      final token = response.data!['token'] as String;
      final user = User.fromJson(response.data!['user'] as Map<String, dynamic>);

      _apiService.setToken(token);

      return {
        'token': token,
        'user': user,
      };
    } catch (e) {
      throw Exception('Registration failed: ${e.toString()}');
    }
  }

  Future<User> getProfile() async {
    try {
      final response = await _apiService.get<Map<String, dynamic>>(
        '/auth/profile',
        requiresAuth: true,
        fromJson: (data) => data as Map<String, dynamic>,
      );

      if (!response.success || response.data == null) {
        throw Exception(response.error ?? 'Failed to load profile');
      }

      return User.fromJson(response.data!['user'] as Map<String, dynamic>);
    } catch (e) {
      throw Exception('Failed to load profile: ${e.toString()}');
    }
  }

  String? getToken() {
    return _apiService.getToken();
  }

  void setToken(String? token) {
    _apiService.setToken(token);
  }

  void logout() {
    _apiService.setToken(null);
  }
}
