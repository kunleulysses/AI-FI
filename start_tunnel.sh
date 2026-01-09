#!/bin/bash
echo "🚇 Establishing Quantum Tunnel to AION..."
echo "========================================"

# Start tunnel using npx (no global install needed)
npx localtunnel --port 3000 --local-host localhost
