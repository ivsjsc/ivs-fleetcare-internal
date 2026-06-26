# Deployment Guide

## Prerequisites

- Docker and Docker Compose installed
- Node.js 18+ and npm 9+
- PostgreSQL database (or use the provided docker-compose setup)
- GitHub account (for CI/CD)

## Local Development with Docker Compose

### Quick Start

1. Clone the repository:
```bash
git clone <repository-url>
cd ivs-fleetcare-internal
```

2. Start all services:
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database on port 5432
- API server on port 3001
- Admin Web on port 3000
- Driver PWA on port 3002

3. View logs:
```bash
docker-compose logs -f
```

4. Stop services:
```bash
docker-compose down
```

### Environment Variables

The docker-compose.yml uses default environment variables. For production, create a `.env` file:

```env
# Database
DATABASE_URL=postgresql://fleetcare:your_password@postgres:5432/fleetcare_db

# API
NODE_ENV=production
PORT=3001
JWT_SECRET=your_jwt_secret

# Admin Web
NEXT_PUBLIC_API_URL=https://your-api-domain.com

# Driver PWA
NEXT_PUBLIC_API_URL=https://your-api-domain.com
```

## Manual Build and Run

### Build All Applications

```bash
npm install
npm run build
```

### Build Individual Applications

```bash
# API
npm run build -- --filter=@fleetcare/api

# Admin Web
npm run build -- --filter=@fleetcare/admin-web

# Driver PWA
npm run build -- --filter=@fleetcare/driver-pwa
```

### Run with Docker

Build and run each service individually:

```bash
# API
docker build -f apps/api/Dockerfile -t fleetcare/api .
docker run -p 3001:3001 --env-file .env fleetcare/api

# Admin Web
docker build -f apps/admin-web/Dockerfile -t fleetcare/admin-web .
docker run -p 3000:3000 --env-file .env fleetcare/admin-web

# Driver PWA
docker build -f apps/driver-pwa/Dockerfile -t fleetcare/driver-pwa .
docker run -p 3002:3002 --env-file .env fleetcare/driver-pwa
```

## Database Setup

### Generate Prisma Client

```bash
npm run db:generate
```

### Push Schema to Database

```bash
npm run db:push
```

### Seed Database

```bash
npm run db:seed
```

### Open Prisma Studio

```bash
npm run db:studio
```

## CI/CD with GitHub Actions

The project includes a GitHub Actions workflow (`.github/workflows/ci-cd.yml`) that:

1. **Lint and Test**: Runs on every push and pull request
   - Lints all code
   - Type checks TypeScript
   - Runs tests

2. **Build**: Builds all applications after lint/test passes
   - Builds.api, admin-web, and driver-pwa
   - Uploads build artifacts

3. **Docker Build and Push**: On main branch push
   - Builds Docker images for all services
   - Pushes to Docker Hub

4. **Deploy**: On main branch push
   - SSH into deployment server
   - Pulls latest images
   - Restarts services with docker-compose

### Required GitHub Secrets

Configure these secrets in your GitHub repository settings:

- `DOCKER_USERNAME`: Docker Hub username
- `DOCKER_PASSWORD`: Docker Hub password or access token
- `DEPLOY_HOST`: Deployment server hostname/IP
- `DEPLOY_USER`: SSH username for deployment server
- `DEPLOY_SSH_KEY`: Private SSH key for deployment server

### Deployment Server Setup

1. SSH into your deployment server
2. Create deployment directory:
```bash
mkdir -p /opt/fleetcare
cd /opt/fleetcare
```

3. Copy docker-compose.yml to the server
4. Configure environment variables in .env file
5. Ensure Docker and Docker Compose are installed

## Production Deployment

### Option 1: Docker Compose (Recommended)

1. Copy `docker-compose.yml` to your server
2. Configure production environment variables
3. Start services:
```bash
docker-compose up -d
```

### Option 2: Kubernetes

Create Kubernetes manifests for each service. Example structure:

```yaml
# api-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: fleetcare-api
spec:
  replicas: 2
  selector:
    matchLabels:
      app: fleetcare-api
  template:
    metadata:
      labels:
        app: fleetcare-api
    spec:
      containers:
      - name: api
        image: fleetcare/api:latest
        ports:
        - containerPort: 3001
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: fleetcare-secrets
              key: database-url
```

### Option 3: Cloud Platforms

#### Vercel (for Next.js apps)

1. Connect your GitHub repository to Vercel
2. Import `apps/admin-web` and `apps/driver-pwa`
3. Configure build settings:
   - Build Command: `npm run build -- --filter=@fleetcare/admin-web`
   - Output Directory: `.next`
4. Add environment variables

#### Railway/Render (for API)

1. Connect your GitHub repository
2. Select `apps/api` as root directory
3. Configure build settings
4. Add environment variables including DATABASE_URL

## Monitoring and Logs

### Docker Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs api
docker-compose logs admin-web
docker-compose logs driver-pwa

# Follow logs
docker-compose logs -f api
```

### Health Checks

- API: `GET http://localhost:3001/health`
- Admin Web: `GET http://localhost:3000`
- Driver PWA: `GET http://localhost:3002`

## Troubleshooting

### Build Failures

1. Clear Docker cache:
```bash
docker system prune -a
```

2. Rebuild without cache:
```bash
docker-compose build --no-cache
```

### Database Connection Issues

1. Check PostgreSQL is running:
```bash
docker-compose ps postgres
```

2. View PostgreSQL logs:
```bash
docker-compose logs postgres
```

3. Verify DATABASE_URL in .env

### Port Conflicts

If ports are already in use, modify the port mappings in docker-compose.yml:

```yaml
ports:
  - "3001:3001"  # Change to "8080:3001" if needed
```

## Security Considerations

1. **Environment Variables**: Never commit .env files. Use secrets in production.
2. **Database**: Use strong passwords and restrict network access.
3. **API Keys**: Store API keys in environment variables or secret management systems.
4. **HTTPS**: Use reverse proxy (nginx) with SSL certificates in production.
5. **CORS**: Configure CORS properly to restrict allowed origins.

## Backup and Recovery

### Database Backup

```bash
docker-compose exec postgres pg_dump -U fleetcare fleetcare_db > backup.sql
```

### Database Restore

```bash
docker-compose exec -T postgres psql -U fleetcare fleetcare_db < backup.sql
```

### Volume Backup

```bash
docker run --rm -v fleetcare_postgres_data:/data -v $(pwd):/backup alpine tar czf /backup/postgres-backup.tar.gz /data
```

## Scaling

### Horizontal Scaling

Use docker-compose with multiple instances or orchestration tools like Kubernetes:

```yaml
# docker-compose.prod.yml
services:
  api:
    deploy:
      replicas: 3
```

### Load Balancing

Use nginx or cloud load balancers to distribute traffic across instances.

## Performance Optimization

1. **Build Caching**: Use Docker BuildKit for faster builds
2. **Image Optimization**: Use multi-stage builds (already implemented)
3. **Database Indexing**: Ensure proper indexes in Prisma schema
4. **CDN**: Use CDN for static assets
5. **Compression**: Enable gzip compression in nginx

## Support

For issues or questions, refer to:
- Project documentation in `/docs`
- API specification in `docs/API_SPEC.md`
- Data model in `docs/DATA_MODEL.md`
