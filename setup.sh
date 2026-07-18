#!/bin/bash
# Quick Setup Script for Student Task Manager

echo "========================================="
echo "Student Task Manager - Quick Setup"
echo "========================================="
echo ""

# Check if Python is installed
echo "✓ Checking Python installation..."
python --version

echo ""
echo "✓ Installing dependencies..."
cd backend
python -m pip install -r requirements.txt

echo ""
echo "========================================="
echo "✓ Setup Complete!"
echo "========================================="
echo ""
echo "To start the server, run:"
echo "  cd backend"
echo "  python app.py"
echo ""
echo "Then open your browser to:"
echo "  http://127.0.0.1:5000"
echo ""
