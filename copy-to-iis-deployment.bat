@echo off
echo ================================
echo   复制文件到IIS部署文件夹
echo ================================

set SOURCE_DIR=%~dp0
set DEPLOY_DIR=%SOURCE_DIR%iis-deployment

echo 源目录: %SOURCE_DIR%
echo 部署目录: %DEPLOY_DIR%

echo 1. 检查构建是否完成...
if not exist ".next-prod" (
    echo 错误: 请先运行构建命令！
    echo 运行: npm run build
    pause
    exit /b 1
)

echo 2. 复制构建输出...
if exist "%DEPLOY_DIR%\.next-prod" rmdir /s /q "%DEPLOY_DIR%\.next-prod"
xcopy ".next-prod" "%DEPLOY_DIR%\.next-prod" /E /I /Y

echo 3. 复制静态文件...
if exist "public" (
    if exist "%DEPLOY_DIR%\public" rmdir /s /q "%DEPLOY_DIR%\public"
    xcopy "public" "%DEPLOY_DIR%\public" /E /I /Y
)

echo 4. 复制应用文件...
if exist "app" (
    if exist "%DEPLOY_DIR%\app" rmdir /s /q "%DEPLOY_DIR%\app"
    xcopy "app" "%DEPLOY_DIR%\app" /E /I /Y
)

echo 5. 复制组件文件...
if exist "components" (
    if exist "%DEPLOY_DIR%\components" rmdir /s /q "%DEPLOY_DIR%\components"
    xcopy "components" "%DEPLOY_DIR%\components" /E /I /Y
)

if exist "lib" (
    if exist "%DEPLOY_DIR%\lib" rmdir /s /q "%DEPLOY_DIR%\lib"
    xcopy "lib" "%DEPLOY_DIR%\lib" /E /I /Y
)

echo ================================
echo 文件复制完成！
echo ================================
echo 部署文件夹: %DEPLOY_DIR%
echo 下一步: 进入部署文件夹运行 deploy.bat
echo ================================

pause