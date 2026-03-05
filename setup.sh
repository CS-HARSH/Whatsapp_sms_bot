#!/bin/bash

# Fast2SMS Platform - Mac/Linux Setup Script
# This script automatically downloads and installs everything needed

echo ""
echo "========================================"
echo "  Fast2SMS Bulk Messaging Platform"
echo "  Mac/Linux Setup Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo ""
    echo "Please install Node.js from:"
    echo "https://nodejs.org/ (Choose LTS version)"
    echo ""
    echo "Or use Homebrew (Mac):"
    echo "brew install node"
    echo ""
    echo "Or use apt (Linux):"
    echo "sudo apt install nodejs npm"
    echo ""
    exit 1
fi

echo "✓ Node.js found: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not found!"
    exit 1
fi

echo "✓ npm found: $(npm --version)"

# Create project structure
echo ""
echo "📁 Creating project structure..."

mkdir -p backend
mkdir -p frontend
mkdir -p uploads

# Create backend package.json
echo ""
echo "📦 Installing backend dependencies..."

cat > backend/package.json << 'EOF'
{
  "name": "fast2sms-backend",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "body-parser": "^1.20.1",
    "sqlite3": "^5.1.6",
    "multer": "^1.4.5",
    "axios": "^1.4.0",
    "xlsx": "^0.18.5",
    "dotenv": "^16.0.3"
  }
}
EOF

cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo "✓ Backend dependencies installed"
cd ..

# Create .env file
echo ""
echo "🔧 Creating configuration files..."

cat > backend/.env << 'EOF'
NODE_ENV=development
PORT=3000
EOF

echo "✓ Configuration created"

# Create start script for Mac/Linux
cat > start.sh << 'EOF'
#!/bin/bash

echo ""
echo "╔════════════════════════════════════════════════════════╗"
echo "║    Fast2SMS Bulk Messaging Platform - Starting...      ║"
echo "╚════════════════════════════════════════════════════════╝"
echo ""

echo "🚀 Starting server..."
echo "⏳ Please wait..."
sleep 2

echo ""
echo "📱 Opening application in browser..."
sleep 2

# Open browser
if [[ "$OSTYPE" == "darwin"* ]]; then
    open http://localhost:3000
else
    xdg-open http://localhost:3000 2>/dev/null || echo "📍 Open http://localhost:3000 in your browser"
fi

cd backend
node server.js
EOF

chmod +x start.sh

# Create install script
cat > install.sh << 'EOF'
#!/bin/bash

echo "Installing additional dependencies..."
cd backend
npm install
EOF

chmod +x install.sh

# Create cleanup script
cat > cleanup.sh << 'EOF'
#!/bin/bash

echo "Cleaning up..."
rm -rf backend/node_modules
rm -f backend/package-lock.json
echo "✓ Cleanup complete"
EOF

chmod +x cleanup.sh

# Final setup steps
echo ""
echo "========================================="
echo "   SETUP SUCCESSFUL!"
echo "========================================="
echo ""
echo "Next steps:"
echo ""
echo "1️⃣  Get your Fast2SMS API key from:"
echo "   https://www.fast2sms.com"
echo ""
echo "2️⃣  Run the application:"
echo "   ./start.sh"
echo ""
echo "3️⃣  Open browser:"
echo "   http://localhost:3000"
echo ""
echo "4️⃣  Configure settings:"
echo "   - Click ⚙️ Settings"
echo "   - Paste your API key"
echo "   - Save"
echo ""
echo "5️⃣  Start sending messages!"
echo ""
echo "========================================="
echo ""

# Ask if user wants to start now
read -p "Start the application now? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    ./start.sh
fi
