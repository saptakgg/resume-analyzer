@echo off
echo ===================================
echo   ResumeIQ - Resume Analyzer
echo ===================================
echo.

echo Installing backend dependencies...
cd backend
call npm install
cd ..

echo.
echo Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo.
echo Starting servers...
echo.

start "ResumeIQ Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul

start "ResumeIQ Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ===================================
echo   ResumeIQ is running!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:3001
echo ===================================
echo.
echo Close the terminal windows to stop.
pause
