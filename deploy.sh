#!/bin/bash
echo "🚀 Starting Deployment of AI Code Review Assistant..."

# Ensure we are in the right directory
cd "$(dirname "$0")"

# Optional: Pull latest code if this was a git repository on a server
# git pull origin main

echo "📦 Building and starting Docker containers..."
docker-compose up -d --build

echo "✅ Deployment Successful!"
echo "🌐 Frontend is available at: http://localhost"
echo "⚙️  Backend API is available at: http://localhost:8080"
echo "🛡️  Admin Default Credentials: admin@codeassistant.com / Admin@1234"
