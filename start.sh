#!/bin/bash

# 🚀 EVENT DECOR BOOKING PLATFORM - QUICK START

echo "════════════════════════════════════════════════════════════"
echo "  EVENT DECORATION BOOKING PLATFORM - QUICK START"
echo "════════════════════════════════════════════════════════════"
echo ""

# Navigate to project directory
cd /Users/kashif/Documents/ProjectSprints/event-decor-booking-platform

echo "✅ Step 1: Checking dependencies..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm not found. Please install Node.js"
    exit 1
fi
echo "✓ Node.js and npm found"

echo ""
echo "✅ Step 2: Installing dependencies..."
npm install --silent > /dev/null 2>&1 || npm install

echo ""
echo "✅ Step 3: Checking database..."
if [ -f "prisma/dev.db" ]; then
    echo "✓ Database found"
else
    echo "⚠️  Database not found. Creating..."
    DATABASE_URL="file:./prisma/dev.db" npx prisma migrate dev --name init > /dev/null 2>&1
    echo "✓ Database created"
    
    echo ""
    echo "📦 Seeding demo data..."
    DATABASE_URL="file:./prisma/dev.db" node scripts/seed.js
fi

echo ""
echo "════════════════════════════════════════════════════════════"
echo "  ✨ SETUP COMPLETE - STARTING DEVELOPMENT SERVER"
echo "════════════════════════════════════════════════════════════"
echo ""
echo "🌐 Access your application at: http://localhost:3000"
echo ""
echo "📝 Test Account Credentials:"
echo "   Email: test@example.com"
echo "   Password: Test@12345"
echo ""
echo "   Or sign up with a new account!"
echo ""
echo "🛑 To stop the server, press Ctrl+C in this terminal"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""

# Start the development server
npm run dev
