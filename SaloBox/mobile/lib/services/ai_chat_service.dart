import 'package:google_generative_ai/google_generative_ai.dart';
import '../config/app_config.dart';
import '../models/chat.dart';
import '../models/movie.dart';

class AiChatService {
  static final AiChatService _instance = AiChatService._internal();
  factory AiChatService() => _instance;
  AiChatService._internal();

  static AiChatService get instance => _instance;
  
  late final GenerativeModel _model;
  ChatSession? _chatSession;

  void initialize() {
    _model = GenerativeModel(
      model: 'gemini-pro',
      apiKey: AppConfig.geminiApiKey,
      generationConfig: GenerationConfig(
        temperature: 0.7,
        maxOutputTokens: 500,
      ),
    );
    
    // Start a chat session with system context
    _chatSession = _model.startChat(
      history: [
        Content.text(
          'You are a helpful movie expert assistant for SaloBox. '
          'Help users discover movies, answer questions about films, and provide recommendations. '
          'Keep your responses conversational and engaging. When recommending movies, mention their titles clearly.'
        ),
      ],
    );
  }

  Future<ChatResponse> sendMessage(
    String message, {
    List<ChatMessage>? conversationHistory,
  }) async {
    try {
      // Initialize if not already done
      if (_chatSession == null) {
        initialize();
      }

      // Send message to Gemini
      final response = await _chatSession!.sendMessage(
        Content.text(message),
      );

      final responseText = response.text ?? 'Sorry, I could not generate a response.';

      return ChatResponse(
        message: responseText,
        suggestions: _generateSuggestions(message),
      );
    } catch (e) {
      throw Exception('Failed to send message: $e');
    }
  }

  Future<ChatResponse> searchByScene(String sceneDescription) async {
    try {
      final prompt = 'A user is trying to find a movie based on this scene description: "$sceneDescription". '
          'Can you help identify what movie this might be from? Provide specific movie titles if you can identify them.';

      final response = await _model.generateContent([Content.text(prompt)]);
      final responseText = response.text ?? 'Sorry, I could not identify the movie.';

      return ChatResponse(
        message: responseText,
        suggestions: [
          'Tell me more about the scene',
          'Who were the actors?',
          'What genre was it?',
        ],
      );
    } catch (e) {
      throw Exception('Failed to search by scene: $e');
    }
  }

  Future<List<Movie>> getRecommendations({
    List<String>? genres,
    double? minRating,
    List<int>? yearRange,
    List<int>? watchedMovies,
  }) async {
    try {
      String prompt = 'Recommend 5 great movies';
      
      if (genres != null && genres.isNotEmpty) {
        prompt += ' in the ${genres.join(", ")} genre(s)';
      }
      
      if (yearRange != null && yearRange.length == 2) {
        prompt += ' from ${yearRange[0]} to ${yearRange[1]}';
      }
      
      prompt += '. Provide just the movie titles, one per line.';

      final response = await _model.generateContent([Content.text(prompt)]);
      final responseText = response.text ?? '';

      // Parse movie titles from response
      // Note: In a real implementation, you'd want to search TMDB for these titles
      // For now, returning empty list as we don't have TMDB integration in this service
      return [];
    } catch (e) {
      throw Exception('Failed to get recommendations: $e');
    }
  }

  List<String> _generateSuggestions(String lastMessage) {
    if (lastMessage.toLowerCase().contains('recommend')) {
      return [
        'Show me action movies',
        'Find me comedies',
        'What about sci-fi films?',
      ];
    } else if (lastMessage.toLowerCase().contains('actor')) {
      return [
        'Tell me more about this actor',
        'What other movies are they in?',
        'Show me their best work',
      ];
    } else {
      return [
        'Recommend me a movie',
        'Tell me about a scene',
        'What\'s trending?',
      ];
    }
  }

  void resetChat() {
    initialize();
  }
}
