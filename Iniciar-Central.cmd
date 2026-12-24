@echo off
cd /d "%~dp0"
node -e "process.exit(+process.versions.node.split('.')[0] >= 22 ? 0 : 1)"
if errorlevel 1 (
 echo Instale o Node.js 22 ou superior.
 pause
 exit /b 1
)
if not exist node_modules\tsx (
 echo Dependencias ausentes. Execute npm ci no projeto.
 pause
 exit /b 1
)
node --import tsx tools/dev-center/index.mjs open
if errorlevel 1 pause
