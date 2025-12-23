#!/bin/bash

# Habit Tracker Setup Script

echo "🎯 Habit Tracker Setup"
echo "====================="

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm detected: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Check if installation was successful
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
    echo ""
    echo "🚀 Setup complete!"
    echo ""
    echo "Next steps:"
    echo "1. Run: npm run dev"
    echo "2. Open http://localhost:3000 in your browser"
    echo "3. Create your first habit!"
    echo ""
    echo "To build for production: npm run build"
    echo "To deploy to Vercel: Follow the instructions in DEPLOYMENT.md"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
