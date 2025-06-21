# 创建部署包脚本
# 这个脚本会创建一个包含所有必要文件的部署文件夹

Write-Host "=== 创建部署包 ===" -ForegroundColor Green

$deployFolder = "deploy-package"
$currentPath = Get-Location

# 创建部署文件夹
if (Test-Path $deployFolder) {
    Write-Host "删除旧的部署文件夹..." -ForegroundColor Yellow
    Remove-Item $deployFolder -Recurse -Force
}

Write-Host "创建部署文件夹..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $deployFolder | Out-Null

# 构建项目
Write-Host "构建项目..." -ForegroundColor Cyan
npm run build

# 复制必要的文件和文件夹
Write-Host "复制文件..." -ForegroundColor Cyan

# 复制构建后的文件
Copy-Item ".next" "$deployFolder\.next" -Recurse -Force
Copy-Item "public" "$deployFolder\public" -Recurse -Force
Copy-Item "app" "$deployFolder\app" -Recurse -Force
Copy-Item "lib" "$deployFolder\lib" -Recurse -Force

# 复制配置文件
Copy-Item "package.json" "$deployFolder\package.json"
Copy-Item "package-lock.json" "$deployFolder\package-lock.json"
Copy-Item "next.config.mjs" "$deployFolder\next.config.mjs"
Copy-Item "tsconfig.json" "$deployFolder\tsconfig.json"
Copy-Item "tailwind.config.ts" "$deployFolder\tailwind.config.ts"
Copy-Item "postcss.config.mjs" "$deployFolder\postcss.config.mjs"
Copy-Item "components.json" "$deployFolder\components.json"

# 复制部署脚本
Copy-Item "ecosystem.config.js" "$deployFolder\ecosystem.config.js"
Copy-Item "deploy.ps1" "$deployFolder\deploy.ps1"
Copy-Item "deploy.bat" "$deployFolder\deploy.bat"

# 创建 README 文件
$readmeContent = @"
# 部署说明

## 前置要求
- Windows Server
- Node.js (推荐 LTS 版本)
- npm

## 部署步骤

### 方法一：使用批处理文件（推荐）
1. 将整个 deploy-package 文件夹上传到服务器
2. 双击运行 ``deploy.bat`` 文件
3. 等待部署完成

### 方法二：使用 PowerShell
1. 打开 PowerShell（管理员权限）
2. 切换到部署文件夹：``cd deploy-package``
3. 执行：``powershell -ExecutionPolicy Bypass -File deploy.ps1``

### 方法三：手动部署
1. 安装依赖：``npm install --production``
2. 安装 PM2：``npm install -g pm2``
3. 启动应用：``pm2 start ecosystem.config.js --env production``
4. 保存配置：``pm2 save``
5. 设置开机自启：``pm2 startup``

## 管理命令
- 查看状态：``pm2 status``
- 查看日志：``pm2 logs onlook-next-app``
- 重启应用：``pm2 restart onlook-next-app``
- 停止应用：``pm2 stop onlook-next-app``

## 访问应用
部署成功后，在浏览器中访问：http://服务器IP:3000

## 防火墙设置
如果无法访问，请确保开放 3000 端口：
``netsh advfirewall firewall add rule name="Next.js App" dir=in action=allow protocol=TCP localport=3000``

## 故障排除
1. 如果部署失败，检查 Node.js 版本是否兼容
2. 查看 PM2 日志：``pm2 logs onlook-next-app --lines 50``
3. 确保服务器有足够的内存和磁盘空间
"@

$readmeContent | Out-File -FilePath "$deployFolder\README.md" -Encoding UTF8

# 创建环境变量配置文件
$envContent = @"
# 生产环境配置
NODE_ENV=production
PORT=3000

# 如果需要数据库连接，请在此添加
# DATABASE_URL=your_database_url

# 如果需要其他环境变量，请在此添加
"@

$envContent | Out-File -FilePath "$deployFolder\.env.production" -Encoding UTF8

# 创建服务管理脚本
$serviceScriptContent = @"
@echo off
chcp 65001 >nul
title 应用服务管理

:menu
cls
echo ================================
echo      应用服务管理
echo ================================
echo 1. 查看应用状态
echo 2. 启动应用
echo 3. 停止应用
echo 4. 重启应用
echo 5. 查看日志
echo 6. 退出
echo ================================
set /p choice=请选择操作 (1-6): 

if "%choice%"=="1" goto status
if "%choice%"=="2" goto start
if "%choice%"=="3" goto stop
if "%choice%"=="4" goto restart
if "%choice%"=="5" goto logs
if "%choice%"=="6" goto exit
goto menu

:status
pm2 status
pause
goto menu

:start
pm2 start ecosystem.config.js --env production
pause
goto menu

:stop
pm2 stop onlook-next-app
pause
goto menu

:restart
pm2 restart onlook-next-app
pause
goto menu

:logs
pm2 logs onlook-next-app --lines 20
pause
goto menu

:exit
exit
"@

$serviceScriptContent | Out-File -FilePath "$deployFolder\service-manager.bat" -Encoding UTF8

Write-Host "=== 部署包创建完成 ===" -ForegroundColor Green
Write-Host "部署文件夹：$deployFolder" -ForegroundColor Yellow
Write-Host "文件夹大小：$((Get-ChildItem $deployFolder -Recurse | Measure-Object -Property Length -Sum).Sum / 1MB) MB" -ForegroundColor Yellow
Write-Host ""
Write-Host "下一步操作：" -ForegroundColor Cyan
Write-Host "1. 将 '$deployFolder' 文件夹压缩并上传到服务器" -ForegroundColor White
Write-Host "2. 在服务器上解压并运行 deploy.bat" -ForegroundColor White
Write-Host "3. 或者查看 README.md 了解详细部署步骤" -ForegroundColor White 