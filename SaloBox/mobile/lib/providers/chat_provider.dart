import 'package:flutter/foundation.dart';
import '../models/chat.dart';
import '../models/movie.dart';
import '../services/ai_chat_service.dart';

class ChatProvider with ChangeNotifier {
  final AiChatService _aiChatService = AiChatService.instance;
  
  List<ChatMessage> _messages = [];
  bool _isLoading = false;
  String? _error;
  List<Movie>? _suggestedMovies;

  List<ChatMessage> get messages => _messages;
  bool get isLoading => _isLoading;
  String? get error => _error;
  List<Movie>? get suggestedMovies => _suggestedMovies;

  Future<void> sendMessage(String message) async {
    // Add user message
    final userMessage = ChatMessage(role: 'user', content: message);
    _messages.add(userMessage);
    notifyListeners();

    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await _aiChatService.sendMessage(
        message,
        conversationHistory: _messages,
      );

      // Add assistant response
      final assistantMessage = ChatMessage(
        role: 'assistant',
        content: response.message,
      );
      _messages.add(assistantMessage);
      
      if (response.movies != null && response.movies!.isNotEmpty) {
        _suggestedMovies = response.movies;
      }
    } catch (e) {
      _error = e.toString();
      // Add error message
      final errorMessage = ChatMessage(
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
      );
      _messages.add(errorMessage);
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  Future<void> searchByScene(String sceneDescription) async {
    // Add user message
    final userMessage = ChatMessage(
      role: 'user',
      content: 'Scene: ',
    );
    _messages.add(userMessage);
    notifyListeners();

    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await _aiChatService.searchByScene(sceneDescription);

      // Add assistant response
      final assistantMessage = ChatMessage(
        role: 'assistant',
        content: response.message,
      );
      _messages.add(assistantMessage);
      
      if (response.movies != null && response.movies!.isNotEmpty) {
        _suggestedMovies = response.movies;
      }
    } catch (e) {
      _error = e.toString();
      final errorMessage = ChatMessage(
        role: 'assistant',
        content: 'Sorry, I could not find any movies matching that scene.',
      );
      _messages.add(errorMessage);
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void clearMessages() {
    _messages.clear();
    _suggestedMovies = null;
    _error = null;
    notifyListeners();
  }

  void clearError() {
    _error = null;
    notifyListeners();
  }
}
