# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/driver-pwa/package*.json ./apps/driver-pwa/
COPY packages/types/package*.json ./packages/types/
COPY packages/ui/package*.json ./packages/ui/
COPY packages/config/package*.json ./packages/config/

# Install dependencies
RUN npm ci

# Copy source files
COPY apps/driver-pwa ./apps/driver-pwa
COPY packages ./packages
COPY tsconfig.json ./
COPY turbo.json ./

# Build the application
RUN npm run build -- --filter=@fleetcare/driver-pwa

# Production stage
FROM node:18-alpine AS production

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY apps/driver-pwa/package*.json ./apps/driver-pwa/
COPY packages/types/package*.json ./packages/types/
COPY packages/ui/package*.json ./packages/ui/
COPY packages/config/package*.json ./packages/config/

# Install production dependencies only
RUN npm ci --production

# Copy built application
COPY --from=builder /app/apps/driver-pwa/.next ./apps/driver-pwa/.next
COPY --from=builder /app/apps/driver-pwa/public ./apps/driver-pwa/public
COPY --from=builder /app/apps/driver-pwa/next.config.js ./apps/driver-pwa/

# Expose port
EXPOSE 3002

# Start the application
CMD ["npm", "run", "start", "--", "--workspace", "@fleetcare/driver-pwa"]
