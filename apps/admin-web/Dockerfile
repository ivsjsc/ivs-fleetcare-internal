# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/admin-web/package*.json ./apps/admin-web/
COPY packages/types/package*.json ./packages/types/
COPY packages/ui/package*.json ./packages/ui/
COPY packages/config/package*.json ./packages/config/

# Install dependencies
RUN npm ci

# Copy source files
COPY apps/admin-web ./apps/admin-web
COPY packages ./packages
COPY tsconfig.json ./
COPY turbo.json ./

# Build the application
RUN npm run build -- --filter=@fleetcare/admin-web

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/admin-web/package*.json ./apps/admin-web/
COPY packages/types/package*.json ./packages/types/
COPY packages/ui/package*.json ./packages/ui/
COPY packages/config/package*.json ./packages/config/

# Install production dependencies only
RUN npm ci --production

# Copy built application
COPY --from=builder /app/apps/admin-web/.next ./apps/admin-web/.next
COPY --from=builder /app/apps/admin-web/public ./apps/admin-web/public
COPY --from=builder /app/apps/admin-web/next.config.js ./apps/admin-web/

# Expose port
EXPOSE 3000

# Start the application
CMD ["npm", "run", "start", "--", "--workspace", "@fleetcare/admin-web"]
