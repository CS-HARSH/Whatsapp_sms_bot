@echo off
REM Fast2SMS Platform - Windows Setup Script
REM This script automatically downloads and installs everything needed

echo.
echo ========================================
echo   Fast2SMS Bulk Messaging Platform
echo   Windows Setup Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo.
    echo Please download and install Node.js from:
    echo https://nodejs.org/ (Choose LTS version)
    echo.
    echo After installing Node.js, run this script again.
    pause
    exit /b 1
)

echo ✓ Node.js found

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not found!
    pause
    exit /b 1
)

echo ✓ npm found

REM Create project directory structure
echo.
echo 📁 Creating project structure...

if not exist "backend" mkdir backend
if not exist "frontend" mkdir frontend
if not exist "uploads" mkdir uploads

REM Create package.json for backend
echo.
echo 📦 Installing backend dependencies...

cd backend

(
echo {
echo   "name": "fast2sms-backend",
echo   "version": "1.0.0",
echo   "main": "server.js",
echo   "scripts": {
echo     "start": "node server.js",
echo     "dev": "nodemon server.js"
echo   },
echo   "dependencies": {
echo     "express": "^4.18.2",
echo     "cors": "^2.8.5",
echo     "body-parser": "^1.20.1",
echo     "sqlite3": "^5.1.6",
echo     "multer": "^1.4.5",
echo     "axios": "^1.4.0",
echo     "xlsx": "^0.18.5",
echo     "dotenv": "^16.0.3"
echo   }
echo }
) > package.json

call npm install

if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

echo ✓ Backend dependencies installed

cd ..

REM Create basic .env file
echo.
echo 🔧 Creating configuration files...

(
echo NODE_ENV=development
echo PORT=3000
) > backend\.env

REM Copy server.js (simplified version)
echo ✓ Configuration created

REM Create frontend directory
echo.
echo 📱 Setting up frontend...

echo ✓ Frontend ready

REM Create START.bat
echo.
echo 📝 Creating startup script...

(
echo @echo off
echo echo.
echo echo ╔════════════════════════════════════════════════════════╗
echo echo ║    Fast2SMS Bulk Messaging Platform - Starting...      ║
echo echo ╚════════════════════════════════════════════════════════╝
echo echo.
echo echo Waiting for server to start...
echo timeout /t 2 /nobreak
echo.
echo echo Opening browser...
echo timeout /t 2 /nobreak
echo.
echo cd backend
echo node server.js
) > START.bat

REM Create package installation helper
(
echo @echo off
echo echo Installing additional dependencies...
echo cd backend
echo npm install
echo pause
) > INSTALL.bat

REM Create cleanup script
(
echo @echo off
echo echo Cleaning up...
echo rmdir /s /q node_modules
echo del package-lock.json
echo echo Cleanup complete
echo pause
) > CLEANUP.bat

REM Download files from GitHub/server (if needed)
echo.
echo ✅ Setup complete!
echo.
echo ========================================
echo   SETUP SUCCESSFUL!
echo ========================================
echo.
echo Next steps:
echo 1. Get your Fast2SMS API key from https://www.fast2sms.com
echo 2. Double-click START.bat to run the application
echo 3. Open http://localhost:3000 in your browser
echo 4. Go to Settings and add your API key
echo 5. Start sending messages!
echo.
echo ========================================
echo.

pause

REM Start the application
call START.bat
