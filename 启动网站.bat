@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Doodle Portfolio - Local Preview

echo.
echo  ==========================================
echo   Doodle Portfolio - Local Preview
echo  ==========================================
echo.
echo   Starting local server...
echo   If the browser does not open, go to:
echo   http://localhost:8000/
echo.
echo   Keep this window open while browsing.
echo.

where python >nul 2>nul
if errorlevel 1 goto nopython

start "" /b powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:8000/'"
python -m http.server 8000

echo.
echo  Local server stopped.
pause
exit /b

:nopython
echo  Python was not found.
echo  You can still open index.html directly.
echo.
pause
exit /b
