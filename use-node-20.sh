#!/bin/bash

# This script ensures Node.js 20.19.0 is used for this project
echo "🚀 Setting up Node.js 20.19.0 for this project..."

# Load NVM
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Use Node.js 20.19.0
nvm use 20.19.0

# Verify
echo ""
echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Start a new bash session with the correct Node version
echo "🔄 Starting new shell session with Node.js 20.19.0..."
echo "   Type 'exit' to return to the previous shell"
echo ""

exec bash
