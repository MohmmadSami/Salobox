# SaloBox Mobile App Guide

## Overview

The SaloBox mobile app is built with Flutter and provides a beautiful, intuitive interface for discovering movies using AI.

## Features

- **Movie Discovery**: Browse trending, popular, and top-rated movies
- **AI Chat**: Chat with an AI assistant about movies
- **Scene Search**: Describe a scene to find movies
- **Movie Details**: View comprehensive movie information
- **Search**: Search for movies by title
- **User Authentication**: Register and login
- **Watchlist**: Save favorite movies (coming soon)

## Project Structure

```
mobile/
├── lib/
│   ├── config/          # App configuration
│   ├── models/          # Data models
│   ├── providers/       # State management
│   ├── screens/         # UI screens
│   ├── services/        # API services
│   ├── utils/           # Utilities
│   └── widgets/         # Reusable widgets
├── assets/              # Images and assets
└── pubspec.yaml         # Dependencies
```

## Setup

### Prerequisites

- Flutter SDK 3.16+
- Dart 3.0+
- Android Studio / Xcode
- VS Code (recommended)

### Installation

1. Install Flutter SDK
2. Clone the repository
3. Navigate to mobile directory
4. Install dependencies:

```bash
cd mobile
flutter pub get
```

5. Run the app:

```bash
flutter run
```

## Configuration

Update `lib/config/app_config.dart` with your API endpoint:

```dart
static const String apiBaseUrl = 'http://your-api-url/api';
```

## Screens

### Splash Screen
- Initial loading screen
- Checks authentication status

### Login/Register
- User authentication
- Form validation
- Error handling

### Home Screen
- Displays movie carousels
- Trending, Popular, Top Rated sections
- Navigation to other screens

### Movie Detail Screen
- Movie information
- Cast and crew
- Similar movies
- Add to watchlist

### Chat Screen
- AI-powered chat interface
- Movie recommendations
- Scene description search

### Search Screen
- Search movies by title
- Filter and sort options

### Profile Screen
- User information
- Watchlist
- Settings
- Logout

## State Management

Uses Provider pattern for state management:

- **AuthProvider**: Authentication state
- **MovieProvider**: Movie data
- **ChatProvider**: Chat history

## API Integration

All API calls are handled through service classes:

- **ApiService**: Base HTTP client
- **AuthService**: Authentication
- **MovieService**: Movie data
- **AiChatService**: AI features

## Theming

Dark theme with Material Design 3:

- Primary Color: Blue (#3B82F6)
- Accent Color: Red (#EA2A33)
- Background: Dark (#0D1117)

## Building

### Development

```bash
flutter run
```

### Android Release

```bash
flutter build apk --release
flutter build appbundle --release
```

### iOS Release

```bash
flutter build ios --release
```

## Testing

```bash
# Run all tests
flutter test

# Run with coverage
flutter test --coverage
```

## Troubleshooting

### Common Issues

**Issue**: Network error
**Solution**: Check API URL in app_config.dart

**Issue**: Build fails
**Solution**: Run `flutter clean && flutter pub get`

**Issue**: API returns 401
**Solution**: Check if token is valid, try logging in again
