# SaloBox Deployment Guide

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- PostgreSQL 14+
- Redis 7+

## Environment Variables

Create a `.env` file in the backend directory with required variables.

## Docker Deployment

### 1. Build and Run with Docker Compose

```bash
cd SaloBox
docker-compose up -d
```

### 2. Run Migrations

```bash
docker exec -it salobox-backend npm run migrate
```

### 3. Seed Database (Optional)

```bash
docker exec -it salobox-backend npm run seed
```

## Manual Deployment

### Backend

```bash
cd backend
npm install
npm run build
npm run migrate
npm run start:prod
```

### Mobile App

#### Android

```bash
cd mobile
flutter build apk --release
flutter build appbundle --release
```

#### iOS

```bash
cd mobile
flutter build ios --release
```

## Production Checklist

- [ ] Set strong JWT_SECRET
- [ ] Configure proper CORS origins
- [ ] Enable SSL/TLS
- [ ] Set up database backups
- [ ] Configure monitoring
- [ ] Set up CDN for static assets
- [ ] Enable rate limiting
- [ ] Configure log rotation
- [ ] Set up health checks
- [ ] Configure firewall rules

## Monitoring

### Health Check

```bash
curl http://localhost:3000/api/health
```

### Logs

```bash
# Docker logs
docker logs -f salobox-backend

# Application logs
tail -f backend/logs/app.log
```

## Backup

### Database Backup

```bash
docker exec salobox-postgres pg_dump -U salobox salobox > backup.sql
```

### Restore

```bash
docker exec -i salobox-postgres psql -U salobox salobox < backup.sql
```
