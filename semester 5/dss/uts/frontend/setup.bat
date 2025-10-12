@echo off
echo 🚀 Setting up DSS Frontend...

cd /d "c:\coding\semester 5\dss\frontend"

echo 📦 Installing dependencies...
call npm install

echo ✅ Setup complete!
echo.
echo 🌟 To start the development server:
echo    npm start
echo.
echo 📖 Frontend will run on: http://localhost:3000
echo 🔗 Make sure backend API is running on: http://localhost:8000
echo.
pause