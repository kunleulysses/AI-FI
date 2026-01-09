#!/bin/bash

# AI-Fi Production Deployment Script
# Usage: ./deploy.sh

set -e

echo "🚀 AI-Fi Production Deployment"
echo "================================"

# Check if .env exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found"
    echo "📝 Copy .env.production.example to .env and configure it"
    exit 1
fi

# Load environment variables
source .env

echo "📦 Building Docker images..."
docker-compose -f docker-compose.production.yml build

echo "🗄️  Starting database..."
docker-compose -f docker-compose.production.yml up -d postgres

echo "⏳ Waiting for database to be ready..."
sleep 10

echo "🔄 Running database migrations..."
# Add your migration command here
# docker-compose -f docker-compose.production.yml exec backend npm run migrate

echo "🚀 Starting all services..."
docker-compose -f docker-compose.production.yml up -d

echo "✅ Deployment complete!"
echo ""
echo "📊 Service Status:"
docker-compose -f docker-compose.production.yml ps

echo ""
echo "🌐 Access points:"
echo "   Backend:  http://localhost:3000"
echo "   Frontend: http://localhost:80"
echo "   n8n:      http://localhost:5678"
echo ""
echo "📝 View logs: docker-compose -f docker-compose.production.yml logs -f"
echo "🛑 Stop services: docker-compose -f docker-compose.production.yml down"
