#!/bin/bash
# ZyloHex Holdings one-click launcher for macOS
cd "$(dirname "$0")"

if ! command -v npm >/dev/null 2>&1; then
  echo ""
  echo "[ERROR] Node.js was not found on this Mac."
  echo "Install it from https://nodejs.org (the LTS version), then run this file again."
  echo ""
  read -r -p "Press Enter to close..."
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "First run: installing dependencies, please wait..."
  npm install || {
    echo ""
    echo "[ERROR] npm install failed. Check your internet connection and try again."
    read -r -p "Press Enter to close..."
    exit 1
  }
fi

echo ""
echo "Starting ZyloHex Holdings..."
echo "Open http://localhost:5173 in your browser."
echo "Press Ctrl+C in this window to stop the website."
echo ""
npm run dev
