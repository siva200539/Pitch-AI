#!/bin/bash
set -e

echo ""
echo "╔══════════════════════════════════════╗"
echo "║     🚀 PitchAI — Setup Script        ║"
echo "╚══════════════════════════════════════╝"
echo ""

# Check Node version
NODE_VER=$(node -v 2>/dev/null || echo "not found")
echo "✓ Node.js: $NODE_VER"

if [ "$NODE_VER" = "not found" ]; then
  echo "❌ Node.js not found. Please install Node.js 18+ first."
  exit 1
fi

echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
echo "✅ Backend dependencies installed"

echo ""
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install
echo "✅ Frontend dependencies installed"
cd ..

echo ""
echo "⚙️  Setting up environment files..."

if [ ! -f backend/.env ]; then
  cp backend/.env.example backend/.env
  echo "✅ Created backend/.env — PLEASE EDIT IT with your credentials"
else
  echo "ℹ️  backend/.env already exists"
fi

if [ ! -f frontend/.env ]; then
  echo "REACT_APP_API_URL=http://localhost:5000/api" > frontend/.env
  echo "✅ Created frontend/.env"
else
  echo "ℹ️  frontend/.env already exists"
fi

echo ""
echo "╔══════════════════════════════════════════════════════╗"
echo "║              ✅ Setup Complete!                      ║"
echo "╠══════════════════════════════════════════════════════╣"
echo "║                                                      ║"
echo "║  1. Edit backend/.env with your credentials:         ║"
echo "║     - MONGO_URI (MongoDB Atlas connection string)    ║"
echo "║     - ANTHROPIC_API_KEY (or OpenAI/Gemini key)       ║"
echo "║     - JWT_SECRET (any long random string)            ║"
echo "║                                                      ║"
echo "║  2. Start backend:  cd backend && npm run dev        ║"
echo "║  3. Start frontend: cd frontend && npm start         ║"
echo "║                                                      ║"
echo "║  Frontend: http://localhost:3000                     ║"
echo "║  Backend:  http://localhost:5000                     ║"
echo "║                                                      ║"
echo "╚══════════════════════════════════════════════════════╝"
echo ""
