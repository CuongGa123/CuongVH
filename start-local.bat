@echo off
title CuongVH Agriculture - Local Dev Servers
color 0A
echo.
echo  ========================================
echo    CuongVH Agriculture - Khoi dong Local
echo  ========================================
echo.

set BASE_DIR=%~dp0

echo [1/4] Khoi dong Product Traceability (port 3001)...
start "AgroTrace - Port 3001" cmd /k "cd /d %BASE_DIR%product-traceability && npx vite --port 3001"

echo [2/4] Khoi dong Smart Agriculture (port 3002)...
start "AgriTech IoT - Port 3002" cmd /k "cd /d %BASE_DIR%smart-agriculture && npx vite --port 3002"

echo [3/4] Khoi dong Farm Management (port 3003)...
start "FMS - Port 3003" cmd /k "cd /d %BASE_DIR%farm-management && npx vite --port 3003"

timeout /t 3 /nobreak >nul

echo [4/4] Khoi dong Portal (port 3000)...
start "Portal - Port 3000" cmd /k "cd /d %BASE_DIR%portal && npx -y http-server -p 3000 -c-1"

echo.
echo  ========================================
echo    Tat ca server da khoi dong!
echo  ========================================
echo.
echo    Portal:              http://localhost:3000
echo    Product Traceability: http://localhost:3001
echo    Smart Agriculture:    http://localhost:3002
echo    Farm Management:      http://localhost:3003
echo.
echo  Nhan phim bat ky de mo Portal trong trinh duyet...
pause >nul
start http://localhost:3000
