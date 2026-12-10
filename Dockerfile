# Stage 1: Build the Mind (Frontend)
FROM node:20-alpine AS frontend-builder
WORKDIR /app/client/ai-fi

# Install dependencies
COPY client/ai-fi/package*.json ./
RUN npm ci

# Build the Neural Interface
COPY client/ai-fi ./
RUN npm run build

# Stage 2: Awaken the Body (Backend Runtime)
FROM node:20-alpine
WORKDIR /app

# Install system dependencies (for potential native modules)
RUN apk add --no-cache python3 make g++

# Install backend dependencies
COPY package*.json ./
COPY server/package*.json ./server/
# Install dependencies for both root and server if needed, but primarily server
# Assuming root package.json manages workspaces or sharing, but let's be safe and install server deps
WORKDIR /app/server
RUN npm ci --production

# Return to root for standard structure
WORKDIR /app

# Copy Backend Source
COPY server ./server
COPY ai-fi ./ai-fi
COPY eliza-os ./eliza-os
# Supply environment settings through the container runtime.

# Copy Built Frontend from Stage 1
# Server expects it at client/ai-fi/dist
COPY --from=frontend-builder /app/client/ai-fi/dist ./client/ai-fi/dist

# Expose the Neural Port
EXPOSE 3000

# Set production environment
ENV NODE_ENV=production
ENV PORT=3000

# Ignite
CMD ["node", "server/index.cjs"]
