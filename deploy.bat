@echo off
chcp 65001 >nul
title Next.js 应用部署脚本

echo ===================================
echo      Next.js 应用自动部署脚本
echo ===================================
echo 部署时间: %date% %time%
echo.

:: 检查是否为管理员权限
net session >nul 2>&1
if %errorLevel% == 0 (
    echo ✓ 运行在管理员权限下
) else (
    echo ! 建议以管理员权限运行以确保防火墙配置成功
)

:: 检查 Node.js 是否安装
echo 检查环境依赖...
node --version >nul 2>&1
if %errorLevel% neq 0 (
    echo ✗ Node.js 未安装，请先安装 Node.js
    echo   下载地址: https://nodejs.org/
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    echo ✓ Node.js 版本: %NODE_VERSION%
)

:: 检查 npm 是否安装
npm --version >nul 2>&1
if %errorLevel% neq 0 (
    echo ✗ npm 未安装
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
    echo ✓ npm 版本: %NPM_VERSION%
)

:: 检查 package.json 是否存在
if not exist "package.json" (
    echo ✗ 当前目录不包含 package.json 文件
    echo   请确保在正确的项目目录中运行此脚本
    pause
    exit /b 1
)

echo ✓ 环境检查通过
echo.

:: 询问是否跳过依赖安装
set /p SKIP_INSTALL=是否跳过依赖安装? (y/N): 
if /i "%SKIP_INSTALL%"=="y" (
    echo ! 跳过依赖安装
    goto skip_install
)

:: 安装依赖
echo === 安装依赖 ===
echo 正在安装生产环境依赖...
npm install --production
if %errorLevel% neq 0 (
    echo ✗ 依赖安装失败
    pause
    exit /b 1
)
echo ✓ 依赖安装完成
echo.

:skip_install

:: 检查 PM2 是否安装
echo === 检查 PM2 ===
pm2 --version >nul 2>&1
if %errorLevel% neq 0 (
    echo ! PM2 未安装，正在安装...
    npm install -g pm2
    if %errorLevel% neq 0 (
        echo ✗ PM2 安装失败
        pause
        exit /b 1
    )
    echo ✓ PM2 安装完成
) else (
    for /f "tokens=*" %%i in ('pm2 --version') do set PM2_VERSION=%%i
    echo ✓ PM2 已安装，版本: %PM2_VERSION%
)
echo.

:: 停止现有应用
echo === 停止现有应用 ===
pm2 stop onlook-next-app >nul 2>&1
pm2 delete onlook-next-app >nul 2>&1
echo ✓ 已清理现有应用实例
echo.

:: 设置环境变量
set NODE_ENV=production
set PORT=3000

:: 启动应用
echo === 启动应用 ===
if exist "ecosystem.config.js" (
    echo 使用 ecosystem.config.js 配置文件...
    pm2 start ecosystem.config.js --env production
) else (
    echo 使用默认配置...
    pm2 start npm --name "onlook-next-app" -- start
)

if %errorLevel% neq 0 (
    echo ✗ 应用启动失败
    pause
    exit /b 1
)
echo ✓ 应用启动成功
echo.

:: 保存 PM2 配置
echo === 保存 PM2 配置 ===
pm2 save
if %errorLevel% neq 0 (
    echo ! PM2 配置保存失败，但应用已启动
) else (
    echo ✓ PM2 配置已保存
)
echo.

:: 设置开机自启
echo === 配置开机自启 ===
pm2 startup >nul 2>&1
if %errorLevel% neq 0 (
    echo ! 开机自启配置可能需要管理员权限
    echo   请手动运行: pm2 startup
) else (
    echo ✓ 已配置开机自启
)
echo.

:: 配置防火墙
echo === 配置防火墙 ===
netsh advfirewall firewall show rule name="Next.js App" >nul 2>&1
if %errorLevel% neq 0 (
    echo 正在添加防火墙规则...
    netsh advfirewall firewall add rule name="Next.js App" dir=in action=allow protocol=TCP localport=3000
    if %errorLevel% neq 0 (
        echo ! 防火墙配置失败，可能需要管理员权限
    ) else (
        echo ✓ 防火墙规则已添加
    )
) else (
    echo ✓ 防火墙规则已存在
)
echo.

:: 显示应用状态
echo === 应用状态 ===
pm2 status
echo.

:: 获取本机IP地址
for /f "tokens=2 delims=:" %%i in ('ipconfig ^| findstr /C:"IPv4"') do (
    for /f "tokens=1" %%j in ("%%i") do set LOCAL_IP=%%j
)

echo ===================================
echo          部署完成
echo ===================================
echo 应用已成功启动！
echo.
echo 访问地址:
echo   本地访问: http://localhost:3000
echo   局域网访问: http://%LOCAL_IP%:3000
if not "%COMPUTERNAME%"=="" (
    echo   计算机名访问: http://%COMPUTERNAME%:3000
)
echo.
echo 管理命令:
echo   查看状态: pm2 status
echo   查看日志: pm2 logs onlook-next-app
echo   重启应用: pm2 restart onlook-next-app
echo   停止应用: pm2 stop onlook-next-app
echo.
echo 如需管理应用，可运行 service-manager.bat
echo ===================================

:: 询问是否立即查看应用状态
set /p OPEN_STATUS=是否查看应用运行状态? (Y/n): 
if /i not "%OPEN_STATUS%"=="n" (
    echo.
    echo 当前应用状态:
    pm2 logs onlook-next-app --lines 10
)

echo.
echo 部署脚本执行完成。
pause 