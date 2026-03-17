@echo off
echo ========================================
echo Starting Aakansha Dairy - Clean Mode
echo ========================================
echo.

echo Step 1: Finding and killing process on port 3000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000') do (
    echo Killing process with PID: %%a
    taskkill /F /PID %%a
)

echo.
echo Step 2: Waiting for port to be free...
timeout /t 2 /nobreak >nul

echo.
echo Step 3: Starting backend...
cd /d F:\aakansha-dairy\backend
start "Backend" cmd /k "npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo Step 4: Starting frontend...
cd /d F:\aakansha-dairy\frontend
start "Frontend" cmd /k "npm start"

echo.
echo ========================================
echo Application is starting!
echo Backend: http://localhost:3000
echo Frontend: http://localhost:3001
echo ========================================
