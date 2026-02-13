#!/bin/bash

echo "🚀 Starting Temple Management System..."

echo "1. Starting MongoDB..."
sudo systemctl start mongodb
sleep 2

echo "2. Setting up AI Model API..."
cd ai-model
pip install -r requirements.txt
echo "✅ AI Model dependencies installed"

echo "3. Setting up Backend..."
cd ../temple-management
npm install
npm run setup-all
echo "✅ Backend setup complete"

echo "4. Starting AI Model API (Port 8000)..."
cd ../ai-model
python main.py &
AI_PID=$!
sleep 5

echo "5. Starting Backend Server (Port 3000)..."
cd ../temple-management
npm run dev &
BACKEND_PID=$!
sleep 5

echo "🎉 All services started!"
echo "   AI Model API: http://localhost:8000"
echo "   Backend API:  http://localhost:3000"
echo "   MongoDB:      localhost:27017"

echo "Press Ctrl+C to stop all services"
trap "kill $AI_PID $BACKEND_PID; exit" INT
wait