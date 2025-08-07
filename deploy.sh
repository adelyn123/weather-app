#!/bin/bash

# 🌤️ Weather App Deployment Script

echo "🚀 Starting Weather App deployment..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Build the project
echo "🔨 Building for production..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "📁 Production files created in 'dist' folder"
    echo ""
    echo "🌐 Deployment options:"
    echo "1. Vercel:     vercel"
    echo "2. Netlify:    Drag 'dist' folder to netlify.com"
    echo "3. GitHub Pages: npm install -g gh-pages && gh-pages -d dist"
    echo "4. Firebase:   firebase deploy"
    echo ""
    echo "📖 See DEPLOYMENT.md for detailed instructions"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi 