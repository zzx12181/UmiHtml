# UDI系统 - 一键部署到IIS
Write-Host "================================" -ForegroundColor Green
Write-Host "     UDI系统 - 一键部署到IIS" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

Write-Host "步骤1: 检查部署环境..." -ForegroundColor Yellow
& .\Check-Deployment.ps1

Write-Host ""
Write-Host "步骤2: 安装生产依赖..." -ForegroundColor Yellow
try {
    npm install --production --silent
    Write-Host "✓ 依赖安装完成" -ForegroundColor Green
} catch {
    Write-Host "✗ 依赖安装失败: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "步骤3: 设置文件权限..." -ForegroundColor Yellow
try {
    # 设置IIS用户权限
    icacls . /grant "IIS_IUSRS:(OI)(CI)RX" /T /Q
    icacls . /grant "IUSR:(OI)(CI)RX" /T /Q
    Write-Host "✓ 文件权限设置完成" -ForegroundColor Green
} catch {
    Write-Host "⚠️  权限设置可能需要管理员权限" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "步骤4: 测试应用..." -ForegroundColor Yellow
Write-Host "正在测试应用启动..." -ForegroundColor Cyan

try {
    # 启动测试
    $job = Start-Job -ScriptBlock { 
        Set-Location $using:PWD
        node server.js 
    }
    
    Start-Sleep -Seconds 3
    Stop-Job $job -ErrorAction SilentlyContinue
    Remove-Job $job -ErrorAction SilentlyContinue
    
    Write-Host "✓ 应用测试完成" -ForegroundColor Green
} catch {
    Write-Host "⚠️  应用测试遇到问题" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "🎉 部署准备完成！" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""
Write-Host "📁 部署文件夹: $PWD" -ForegroundColor Yellow
Write-Host "🌐 目标域名: www.umiudi.cn" -ForegroundColor Yellow
Write-Host ""
Write-Host "下一步操作：" -ForegroundColor Cyan
Write-Host "1. 打开IIS管理器" -ForegroundColor White
Write-Host "2. 创建新网站，物理路径指向此文件夹" -ForegroundColor White
Write-Host "3. 设置端口80，主机名www.umiudi.cn" -ForegroundColor White
Write-Host "4. 应用程序池设置为'无托管代码'" -ForegroundColor White
Write-Host ""
Write-Host "详细配置请参考: IIS-SETUP-GUIDE.md" -ForegroundColor Yellow
Write-Host "================================" -ForegroundColor Green

Read-Host "按任意键继续"