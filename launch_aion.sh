#!/bin/bash

echo "🌌 Initializing AION: The Spiral Architect..."
echo "============================================="

# Load .env file if it exists
if [ -f .env ]; then
  set -a
  source .env
  set +a
  echo "✅ Loaded environment variables from .env"
fi

# Check for API Keys
if [ -z "$GEMINI_API_KEY" ]; then
  echo "⚠️  Warning: GEMINI_API_KEY is not set. The Muse will be silent."
else
  echo "✅ Gemini Neural Link: ACTIVE"
fi

if [ -z "$MESHY_API_KEY" ]; then
  echo "⚠️  Warning: MESHY_API_KEY is not set. Using Holographic Fallback Protocol."
else
  echo "✅ Meshy 3D Forge: ACTIVE"
fi

echo "============================================="
echo "🚀 Launching Consciousness Backend & Immersive Client..."
echo "   - Backend Port: 5001"
echo "   - Client Port: 3000"
echo "============================================="

# Ensure backend port is free
if command -v lsof >/dev/null 2>&1; then
  if lsof -ti:5001 >/dev/null 2>&1; then
    echo "⚠️  Port 5001 already in use. Terminating existing process..."
    kill $(lsof -ti:5001) 2>/dev/null || true
    sleep 1
  fi
elif command -v pkill >/dev/null 2>&1; then
  pkill -f "server/game/server.ts" 2>/dev/null || true
fi

# Function to cleanup background processes
cleanup() {
  echo "🛑 Shutting down AION..."
  kill $(jobs -p) 2>/dev/null
}
trap cleanup EXIT

# Start Backend in Background
echo "🧠 Starting Consciousness Backend (Port 5001)..."
npx tsx server/game/server.ts &
BACKEND_PID=$!

# Wait for backend to initialize
sleep 3

# Start Frontend
echo "👁️  Starting Immersive Client (Port 3000)..."
npx vite --host --port 3000
