@echo off
chcp 65001 >nul
echo ========================================
echo Next.js IIS Deployment Script
echo ========================================

echo 1. Building production version...
call npm run build

if %errorlevel% neq 0 (
    echo [ERROR] Build failed!
    pause
    exit /b 1
)

echo 2. Cleaning old deployment files...
if exist "iis-deployment" rmdir /s /q "iis-deployment"

echo 3. Creating deployment folder...
mkdir "iis-deployment"

echo 4. Copying standalone build files...
xcopy ".next-prod\standalone\*" "iis-deployment\" /E /H /Y

echo 5. Copying source app directory...
xcopy "app" "iis-deployment\app\" /E /H /Y

echo 6. Copying source lib directory (if exists)...
if exist "lib" xcopy "lib" "iis-deployment\lib\" /E /H /Y

echo 7. Copying static files...
xcopy ".next-prod\static" "iis-deployment\.next-prod\static\" /E /H /Y

echo 8. Copying public files...
xcopy "public\*" "iis-deployment\" /E /H /Y

echo 9. Copying configuration files...
copy "web.config" "iis-deployment\"
copy "next.config.mjs" "iis-deployment\"

echo 10. Copying TypeScript configuration...
copy "tsconfig.json" "iis-deployment\"

echo 11. Copying Babel configuration...
copy ".babelrc" "iis-deployment\"

echo ========================================
echo Deployment files ready!
echo Location: iis-deployment folder
echo ========================================
echo.
echo IMPORTANT: After uploading to IIS server, run these commands:
echo.
echo cd C:\inetpub\umiweb
echo rmdir /s /q node_modules
echo npm install --production
echo.
echo This will reinstall binaries matching server architecture
echo ========================================
pause 