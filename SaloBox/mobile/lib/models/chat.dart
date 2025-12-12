import 'movie.dart';

class ChatMessage {
  final String role;
  final String content;
  final DateTime timestamp;

  ChatMessage({
    required this.role,
    required this.content,
    DateTime? timestamp,
  }) : timestamp = timestamp ?? DateTime.now();

  factory ChatMessage.fromJson(Map<String, dynamic> json) {
    return ChatMessage(
      role: json['role'] as String,
      content: json['content'] as String,
      timestamp: json['timestamp'] != null
          ? DateTime.parse(json['timestamp'] as String)
          : DateTime.now(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'role': role,
      'content': content,
      'timestamp': timestamp.toIso8601String(),
    };
  }

  bool get isUser => role == 'user';
  bool get isAssistant => role == 'assistant';
}

class ChatResponse {
  final String message;
  final List<Movie>? movies;
  final List<String>? suggestions;

  ChatResponse({
    required this.message,
    this.movies,
    this.suggestions,
  });

  factory ChatResponse.fromJson(Map<String, dynamic> json) {
    return ChatResponse(
      message: json['message'] as String,
      movies: json['movies'] != null
          ? (json['movies'] as List<dynamic>)
              .map((m) => Movie.fromJson(m as Map<String, dynamic>))
              .toList()
          : null,
      suggestions: json['suggestions'] != null
          ? (json['suggestions'] as List<dynamic>).cast<String>()
          : null,
    );
  }
}
