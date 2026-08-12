@echo off
title ZyloHex Holdings Website
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo.
  echo [ERROR] Node.js was not found on this computer.
  echo Install it from https://nodejs.org (the LTS version), then run this file again.
  echo.
  pause
  exit /b 1
)

if not exist node_modules (
  echo First run: installing dependencies, please wait...
  call npm install
  if errorlevel 1 (
    echo.
    echo [ERROR] npm install failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)

echo.
echo Starting ZyloHex Holdings...
echo Open http://localhost:5173 in your browser.
echo Close this window to stop the website.
echo.
call npm run dev
pause
