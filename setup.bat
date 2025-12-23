@echo off
REM Habit Tracker Setup Script for Windows

echo.
echo 🎯 Habit Tracker Setup
echo =====================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed.
    echo Please install Node.js 16+ from https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected: 
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is not installed.
    echo Please install npm.
    pause
    exit /b 1
)

echo ✅ npm detected: 
npm --version

REM Install dependencies
echo.
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed successfully
echo.
echo 🚀 Setup complete!
echo.
echo Next steps:
echo 1. Run: npm run dev
echo 2. Open http://localhost:3000 in your browser
echo 3. Create your first habit!
echo.
echo To build for production: npm run build
echo To deploy to Vercel: Follow the instructions in DEPLOYMENT.md
echo.
pause
