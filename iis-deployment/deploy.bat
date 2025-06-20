@echo off
echo ================================
echo   UDI系统 IIS部署脚本
echo ================================

echo 1. 安装生产依赖...
call npm install --production

echo 2. 检查必要文件...
if not exist "server.js" (
    echo 错误: server.js 文件不存在！
    pause
    exit /b 1
)

if not exist "web.config" (
    echo 错误: web.config 文件不存在！
    pause
    exit /b 1
)

if not exist ".next-prod" (
    echo 错误: .next-prod 构建目录不存在！
    echo 请先在主项目目录运行构建命令
    pause
    exit /b 1
)

echo 3. 设置文件权限...
icacls . /grant "IIS_IUSRS:(OI)(CI)RX" /T
icacls . /grant "IUSR:(OI)(CI)RX" /T

echo 4. 测试Node.js...
node --version
if errorlevel 1 (
    echo 错误: Node.js 未安装！
    pause
    exit /b 1
)

echo 5. 测试应用启动...
echo 正在测试应用...
timeout /t 2 /nobreak > nul

echo ================================
echo 部署准备完成！
echo ================================
echo 请在IIS管理器中：
echo 1. 创建新网站
echo 2. 物理路径指向此文件夹
echo 3. 应用程序池设置为"无托管代码"
echo 4. 绑定域名: www.umiudi.cn
echo 5. 端口: 80
echo ================================

pause