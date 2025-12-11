#!/bin/bash

# Simple script to preview your APK download website locally

echo "================================================"
echo "   APK Download Website - Local Preview"
echo "================================================"
echo ""

# Check if Python 3 is available
if command -v python3 &> /dev/null; then
    echo "✓ Python 3 found"
    echo ""
    echo "Starting local server..."
    echo ""
    echo "📱 Your website will be available at:"
    echo "   → http://localhost:8000/"
    echo "   → http://localhost:8000/download.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    echo "================================================"
    echo ""
    
    # Start the server
    python3 -m http.server 8000

# Check if Python 2 is available
elif command -v python &> /dev/null; then
    echo "✓ Python 2 found"
    echo ""
    echo "Starting local server..."
    echo ""
    echo "📱 Your website will be available at:"
    echo "   → http://localhost:8000/"
    echo "   → http://localhost:8000/download.html"
    echo ""
    echo "Press Ctrl+C to stop the server"
    echo ""
    echo "================================================"
    echo ""
    
    # Start the server
    python -m SimpleHTTPServer 8000

else
    echo "✗ Python not found"
    echo ""
    echo "Please install Python:"
    echo "  • Mac: brew install python3"
    echo "  • Ubuntu/Debian: sudo apt install python3"
    echo "  • Windows: Download from python.org"
    echo ""
    echo "Alternatives:"
    echo "  • Use VS Code with Live Server extension"
    echo "  • Use: npx serve (if Node.js installed)"
    echo "  • Use: php -S localhost:8000 (if PHP installed)"
    exit 1
fi
