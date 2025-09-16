#!/bin/bash

echo "🔍 Checking Node.js version configuration..."
echo ""

# Check current Node version
echo "Current Node.js version: $(node --version)"
echo "Current npm version: $(npm --version)"
echo ""

# Check if .nvmrc exists and what it specifies
if [ -f ".nvmrc" ]; then
    echo "📄 .nvmrc file found:"
    echo "   Specified version: $(cat .nvmrc)"
    echo ""
else
    echo "❌ .nvmrc file not found!"
    echo ""
fi

# Check if we're using the correct version
EXPECTED_VERSION="20.19.0"
CURRENT_VERSION=$(node --version | sed 's/v//')

if [ "$CURRENT_VERSION" = "$EXPECTED_VERSION" ]; then
    echo "✅ Node.js version matches .nvmrc specification!"
else
    echo "❌ Node.js version mismatch!"
    echo "   Expected: v$EXPECTED_VERSION"
    echo "   Current:  v$CURRENT_VERSION"
    echo ""
    echo "💡 Try running: nvm use"
fi

echo ""
echo "🚀 To ensure this works in new terminal sessions:"
echo "   1. Make sure NVM is loaded: source ~/.nvm/nvm.sh"
echo "   2. Or restart your terminal"
echo "   3. Navigate to this directory: cd $(pwd)"
