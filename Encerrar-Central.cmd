@echo off
cd /d "%~dp0"
node --import tsx tools/dev-center/index.mjs stop
if errorlevel 1 pause
