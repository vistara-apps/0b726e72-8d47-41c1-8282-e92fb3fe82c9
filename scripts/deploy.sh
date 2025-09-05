#!/bin/bash

# Zara's Rights Cards - Production Deployment Script
# This script prepares and deploys the application to production

set -e

echo "🚀 Starting deployment process for Zara's Rights Cards..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version)
echo "📦 Node.js version: $NODE_VERSION"

# Install dependencies
echo "📥 Installing dependencies..."
npm ci

# Run linting
echo "🔍 Running linter..."
npm run lint

# Run type checking
echo "🔧 Type checking..."
npx tsc --noEmit

# Build the application
echo "🏗️ Building application..."
npm run build

# Run tests if they exist
if [ -f "jest.config.js" ] || [ -f "jest.config.ts" ]; then
    echo "🧪 Running tests..."
    npm test
fi

# Check build size
echo "📊 Build analysis:"
du -sh .next/

# Verify critical files exist
echo "✅ Verifying build artifacts..."
if [ ! -d ".next" ]; then
    echo "❌ Error: .next directory not found"
    exit 1
fi

if [ ! -f ".next/BUILD_ID" ]; then
    echo "❌ Error: BUILD_ID not found"
    exit 1
fi

echo "✅ Build verification complete!"

# Display deployment information
echo ""
echo "🎉 Deployment preparation complete!"
echo ""
echo "📋 Deployment Summary:"
echo "   - Application: Zara's Rights Cards"
echo "   - Build ID: $(cat .next/BUILD_ID)"
echo "   - Node.js: $NODE_VERSION"
echo "   - Build size: $(du -sh .next/ | cut -f1)"
echo ""
echo "🚀 Ready for deployment to production!"
echo ""
echo "Next steps:"
echo "1. Deploy to Vercel: vercel --prod"
echo "2. Or deploy to your preferred platform"
echo "3. Update environment variables if needed"
echo "4. Test the deployed application"
echo ""

# Optional: Deploy to Vercel if vercel CLI is available
if command -v vercel &> /dev/null; then
    read -p "🤔 Deploy to Vercel now? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "🚀 Deploying to Vercel..."
        vercel --prod
        echo "✅ Deployment complete!"
    fi
else
    echo "💡 Tip: Install Vercel CLI with 'npm i -g vercel' for easy deployment"
fi

echo "🎊 All done! Your Zara's Rights Cards app is ready for production!"
