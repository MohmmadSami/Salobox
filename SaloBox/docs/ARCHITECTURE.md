# SaloBox Architecture Overview

## System Architecture

SaloBox follows a client-server architecture with a mobile frontend and backend API.

```
┌─────────────────┐
│  Flutter Mobile │
│      App        │
└────────┬────────┘
         │
         │ HTTP/REST
         │
┌────────▼────────┐      ┌──────────┐
│   Backend API   │◄────►│  Redis   │
│  (Node.js)      │      │  Cache   │
└────────┬────────┘      └──────────┘
         │
         │
┌────────▼────────┐      ┌──────────┐
│   PostgreSQL    │      │  TMDB    │
│    Database     │      │   API    │
└─────────────────┘      └──────────┘
                         ┌──────────┐
                         │  Gemini  │
                         │   AI     │
                         └──────────┘
```

## Components

### Mobile App (Flutter)

- **Screens**: UI pages for different features
- **Providers**: State management using Provider pattern
- **Services**: API communication layer
- **Models**: Data models
- **Widgets**: Reusable UI components

### Backend API (Node.js + Express)

- **Controllers**: Handle HTTP requests
- **Services**: Business logic
- **Models**: Database models
- **Middleware**: Authentication, validation, error handling
- **Routes**: API endpoints

### Database (PostgreSQL)

- **users**: User accounts
- **watchlist**: User movie watchlists
- **reviews**: Movie reviews
- **chat_history**: AI chat history

### External Services

- **TMDB API**: Movie data
- **Google Gemini**: AI capabilities
- **Redis**: Caching layer

## Data Flow

### Movie Discovery
1. User opens app
2. App requests trending/popular movies
3. Backend checks Redis cache
4. If not cached, fetches from TMDB API
5. Caches result and returns to app
6. App displays movies

### AI Chat
1. User sends message
2. Backend receives message
3. Constructs prompt with context
4. Sends to Gemini API
5. Processes AI response
6. Optionally searches TMDB
7. Returns formatted response

### Authentication
1. User submits credentials
2. Backend validates and hashes password
3. Generates JWT token
4. Returns token to app
5. App stores token locally
6. Includes token in subsequent requests

## Security

- JWT-based authentication
- Password hashing with bcrypt
- HTTPS/TLS encryption
- Rate limiting
- Input validation
- SQL injection prevention
- CORS configuration

## Scalability

- Stateless API design
- Redis caching
- Database connection pooling
- Horizontal scaling capability
- CDN for static assets
