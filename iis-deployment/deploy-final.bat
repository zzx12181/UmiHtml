@echo off
echo ================================
echo     UDI系统 - 一键部署到IIS
echo ================================

echo 步骤1: 检查部署环境...
call check-deployment.bat
if errorlevel 1 (
    echo 环境检查失败，请修复问题后重试
    pause
    exit /b 1
)

echo.
echo 步骤2: 安装生产依赖...
call npm install --production --silent

echo.
echo 步骤3: 设置文件权限...
icacls . /grant "IIS_IUSRS:(OI)(CI)RX" /T /Q
icacls . /grant "IUSR:(OI)(CI)RX" /T /Q

echo.
echo 步骤4: 测试应用...
echo 正在测试应用启动...
node server.js &
timeout /t 3 /nobreak > nul
taskkill /f /im node.exe > nul 2>&1

echo.
echo ================================
echo 🎉 部署准备完成！
echo ================================
echo 
echo 📁 部署文件夹: %CD%
echo 🌐 目标域名: www.umiudi.cn
echo 
echo 下一步操作：
echo 1. 打开IIS管理器
echo 2. 创建新网站，物理路径指向此文件夹
echo 3. 设置端口80，主机名www.umiudi.cn
echo 4. 应用程序池设置为"无托管代码"
echo 
echo 详细配置请参考: IIS-SETUP-GUIDE.md
echo ================================

pause