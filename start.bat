@echo off
setlocal
title Nithin Kumar U - Portfolio Dev Server (http://localhost:5173)
color 0B
cd /d "%~dp0"

echo ============================================================
echo   NITHIN KUMAR U // 3D WEBGL PORTFOLIO LAUNCHER
echo ============================================================
echo   Workspace : %CD%
echo   Target URL: http://localhost:5173/
echo ============================================================
echo.

where node >nul 2>nul || (
  echo [x] Node.js not found. Please install Node.js from https://nodejs.org and re-run.
  pause & exit /b 1
)

if not exist "node_modules\" (
  echo [*] Installing dependencies...
  call npm install || (echo [x] npm install failed. & pause & exit /b 1)
  echo.
)

echo [*] Starting Vite Dev Server and opening http://localhost:5173/ ...
echo.
call npm run dev -- --host --port 5173 --open
pause
