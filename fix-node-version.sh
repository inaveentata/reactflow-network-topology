#!/bin/bash

echo "🔧 Fixing Node.js version configuration..."
echo ""

# Source the updated bashrc
echo "📝 Reloading .bashrc configuration..."
source ~/.bashrc

echo ""
echo "🔄 Current Node.js version: $(node --version)"
echo "🔄 Current npm version: $(npm --version)"
echo ""

# Force use the correct version
echo "🎯 Forcing Node.js 20.19.0..."
nvm use 20.19.0

echo ""
echo "✅ After reload:"
echo "   Node.js version: $(node --version)"
echo "   npm version: $(npm --version)"
echo ""

# Check if we're in the right directory
if [ -f ".nvmrc" ]; then
    echo "📄 .nvmrc found: $(cat .nvmrc)"
    echo ""
fi

echo "🚀 To make this permanent in new terminals:"
echo "   1. Close this terminal"
echo "   2. Open a new terminal"
echo "   3. Run: cd $(pwd)"
echo "   4. Run: node --version (should show v20.19.0)"
echo ""
echo "💡 If it still doesn't work, run: source ~/.bashrc"
