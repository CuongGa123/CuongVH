@echo off
title CuongVH Agriculture - Build va Deploy
color 0E
echo.
echo  ========================================
echo    CuongVH Agriculture - Auto Deploy
echo  ========================================
echo.

set BASE_DIR=%~dp0

echo [1/3] Dang build Product Traceability...
cd /d %BASE_DIR%product-traceability
call npx vite build --base /product-traceability/
if %errorlevel% neq 0 (
    echo LOI: Build product-traceability that bai!
    pause
    exit /b 1
)
echo     OK!
echo.

echo [2/3] Dang build Smart Agriculture...
cd /d %BASE_DIR%smart-agriculture
call npx vite build --base /smart-agriculture/
if %errorlevel% neq 0 (
    echo LOI: Build smart-agriculture that bai!
    pause
    exit /b 1
)
echo     OK!
echo.

echo [3/3] Dang build Farm Management...
cd /d %BASE_DIR%farm-management
call npx vite build --base /farm-management/
if %errorlevel% neq 0 (
    echo LOI: Build farm-management that bai!
    pause
    exit /b 1
)
echo     OK!
echo.

echo  ========================================
echo    Build thanh cong! Dang upload len server...
echo  ========================================
echo.

cd /d %BASE_DIR%
node %BASE_DIR%deploy-to-server.js

echo.
echo  ========================================
echo    HOAN TAT!
echo  ========================================
echo.
echo  Truy cap: https://nongnghiep.tolacompany.name.vn/
echo.
pause
