@echo off
echo ================================
echo     IIS部署检查脚本
echo ================================

echo 检查文件结构...
echo.

echo [1/8] 检查 server.js...
if exist "server.js" (
    echo ✓ server.js 存在
) else (
    echo ✗ server.js 缺失
    set ERROR=1
)

echo [2/8] 检查 web.config...
if exist "web.config" (
    echo ✓ web.config 存在
) else (
    echo ✗ web.config 缺失
    set ERROR=1
)

echo [3/8] 检查 package.json...
if exist "package.json" (
    echo ✓ package.json 存在
) else (
    echo ✗ package.json 缺失
    set ERROR=1
)

echo [4/8] 检查 next.config.mjs...
if exist "next.config.mjs" (
    echo ✓ next.config.mjs 存在
) else (
    echo ✗ next.config.mjs 缺失
    set ERROR=1
)

echo [5/8] 检查 .next-prod 构建目录...
if exist ".next-prod" (
    echo ✓ .next-prod 目录存在
) else (
    echo ✗ .next-prod 目录缺失
    set ERROR=1
)

echo [6/8] 检查 public 静态文件...
if exist "public" (
    echo ✓ public 目录存在
) else (
    echo ✗ public 目录缺失
    set ERROR=1
)

echo [7/8] 检查 node_modules...
if exist "node_modules" (
    echo ✓ node_modules 目录存在
) else (
    echo ✗ node_modules 目录缺失
    set ERROR=1
)

echo [8/8] 检查 app 目录...
if exist "app" (
    echo ✓ app 目录存在
) else (
    echo ✗ app 目录缺失
    set ERROR=1
)

echo.
echo 检查Node.js环境...
node --version
if errorlevel 1 (
    echo ✗ Node.js 未安装或不在PATH中
    set ERROR=1
) else (
    echo ✓ Node.js 可用
)

echo.
echo 检查依赖包...
if exist "node_modules\next" (
    echo ✓ Next.js 依赖已安装
) else (
    echo ✗ Next.js 依赖缺失，请运行: npm install
    set ERROR=1
)

echo.
if defined ERROR (
    echo ================================
    echo ❌ 部署检查失败！
    echo 请修复上述问题后重试
    echo ================================
) else (
    echo ================================
    echo ✅ 部署检查通过！
    echo 所有必要文件都已就位
    echo ================================
    echo 下一步：在IIS中配置网站
)

pause