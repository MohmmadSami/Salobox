// SaloBox Flutter App - Main Entry
import 'package:flutter/material.dart';
import 'config/app_theme.dart';
import 'config/app_config.dart';
import 'screens/splash_screen.dart';
import 'screens/login_screen.dart';
import 'screens/register_screen.dart';
import 'screens/home_screen.dart';
import 'screens/movie_detail_screen.dart';
import 'screens/chat_screen.dart';
import 'screens/search_screen.dart';
import 'screens/profile_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const SaloBoxApp());
}

class SaloBoxApp extends StatelessWidget {
  const SaloBoxApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: AppConfig.appName,
      debugShowCheckedModeBanner: false,
      theme: AppTheme.darkTheme,
      initialRoute: SplashScreen.routeName,
      routes: {
        SplashScreen.routeName: (_) => const SplashScreen(),
        LoginScreen.routeName: (_) => const LoginScreen(),
        RegisterScreen.routeName: (_) => const RegisterScreen(),
        HomeScreen.routeName: (_) => const HomeScreen(),
        ChatScreen.routeName: (_) => const ChatScreen(),
        SearchScreen.routeName: (_) => const SearchScreen(),
        ProfileScreen.routeName: (_) => const ProfileScreen(),
      },
      onGenerateRoute: (settings) {
        if (settings.name == MovieDetailScreen.routeName) {
          final args = settings.arguments as MovieDetailArgs;
          return MaterialPageRoute(
            builder: (_) => MovieDetailScreen(movieId: args.movieId, initialMovie: args.initialMovie),
          );
        }
        return null;
      },
    );
  }
}
