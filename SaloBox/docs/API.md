# SaloBox Backend API Documentation

## Overview

The SaloBox backend is a RESTful API built with Node.js, Express, and TypeScript. It provides endpoints for user authentication, movie discovery, AI-powered chat, and watchlist management.

## Base URL

```
Development: http://localhost:3000/api
Production: https://api.salobox.com/api
```

## Authentication

Most endpoints require authentication using JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "fullName": "John Doe",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "username": "username",
      "fullName": "John Doe"
    },
    "token": "jwt-token"
  }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer <token>
```

### Movies

#### Get Trending Movies
```http
GET /api/movies/trending?page=1
```

#### Get Popular Movies
```http
GET /api/movies/popular?page=1
```

#### Search Movies
```http
GET /api/movies/search?query=inception&page=1
```

#### Get Movie Details
```http
GET /api/movies/:id
```

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

### Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

- 100 requests per 15 minutes per IP
- Rate limit headers are included in responses
