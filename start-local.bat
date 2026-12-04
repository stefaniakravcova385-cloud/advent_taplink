@echo off
cd /d "%~dp0"
start "Five Star local server" /min cmd /c "python -m http.server 8000"
timeout /t 2 /nobreak >nul
start "Five Star Advent" http://localhost:8000
echo.
echo Local server is running. Close its window to stop it.
pause
