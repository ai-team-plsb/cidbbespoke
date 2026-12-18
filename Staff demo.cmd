@echo off
cd /d "%~dp0"
echo Open the private link below on this laptop. Close this window to stop the staff demo.
node server.cjs --staff
pause
