@echo off
echo 🚀 Starting Temple Management System...

echo 1. Make sure MongoDB is running...
timeout /t 2

echo 2. Setting up AI Model API...
cd ai-model
pip install -r requirements.txt
echo ✅ AI Model dependencies installed

echo 3. Setting up Backend...
cd ..\temple-management
npm install
npm run setup-all
echo ✅ Backend setup complete

echo 4. Starting AI Model API (Port 8000)...
start cmd /k "cd ..\ai-model && python main.py"
timeout /t 5

echo 5. Starting Backend Server (Port 3000)...
start cmd /k "cd ..\temple-management && npm run dev"
timeout /t 5

echo 🎉 All services started!
echo    AI Model API: http://localhost:8000
echo    Backend API:  http://localhost:3000
echo    MongoDB:      localhost:27017