@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0convert-videos.ps1" %*
set "result=%ERRORLEVEL%"
pause
exit /b %result%
