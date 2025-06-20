@echo off
echo ================================
echo     应用程序测试脚本
echo ================================

echo 1. 测试Node.js应用启动...
echo 启动服务器（5秒后自动停止）...
echo.

start /B node server.js
timeout /t 5 /nobreak > nul

echo 2. 测试HTTP响应...
curl -I http://localhost:3000 2>nul
if errorlevel 1 (
    echo ❌ 本地测试失败
    echo 请检查：
    echo - Node.js是否正确安装
    echo - 依赖包是否完整
    echo - server.js是否有语法错误
) else (
    echo ✅ 本地测试成功
)

echo.
echo 3. 测试IIS部署（如果已配置）...
curl -I http://www.umiudi.cn 2>nul
if errorlevel 1 (
    echo ⚠️  IIS测试失败或未配置
    echo 请确保：
    echo - IIS网站已创建并启动
    echo - 域名解析正确
    echo - 防火墙允许80端口
) else (
    echo ✅ IIS部署测试成功
)

echo.
echo ================================
echo 测试完成
echo ================================

pause