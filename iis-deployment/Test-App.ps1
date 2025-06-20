# UDI系统 - 应用程序测试脚本
Write-Host "================================" -ForegroundColor Green
Write-Host "     应用程序测试脚本" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

Write-Host "1. 测试Node.js应用启动..." -ForegroundColor Yellow
Write-Host "启动服务器（5秒后自动停止）..." -ForegroundColor Cyan
Write-Host ""

try {
    # 启动Node.js应用
    $job = Start-Job -ScriptBlock { 
        Set-Location $using:PWD
        node server.js 
    }
    
    # 等待5秒
    Start-Sleep -Seconds 5
    
    # 停止作业
    Stop-Job $job
    Remove-Job $job
    
    Write-Host "✓ Node.js应用启动测试完成" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js应用启动失败: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host ""
Write-Host "2. 测试HTTP响应..." -ForegroundColor Yellow

try {
    # 测试本地连接
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -Method Head -TimeoutSec 10 -ErrorAction Stop
    Write-Host "✅ 本地测试成功 - 状态码: $($response.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "❌ 本地测试失败" -ForegroundColor Red
    Write-Host "请检查：" -ForegroundColor Yellow
    Write-Host "- Node.js是否正确安装" -ForegroundColor Yellow
    Write-Host "- 依赖包是否完整" -ForegroundColor Yellow
    Write-Host "- server.js是否有语法错误" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "3. 测试IIS部署（如果已配置）..." -ForegroundColor Yellow

try {
    $response = Invoke-WebRequest -Uri "http://www.umiudi.cn" -Method Head -TimeoutSec 10 -ErrorAction Stop
    Write-Host "✅ IIS部署测试成功 - 状态码: $($response.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "⚠️  IIS测试失败或未配置" -ForegroundColor Yellow
    Write-Host "请确保：" -ForegroundColor Yellow
    Write-Host "- IIS网站已创建并启动" -ForegroundColor Yellow
    Write-Host "- 域名解析正确" -ForegroundColor Yellow
    Write-Host "- 防火墙允许80端口" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "4. 检查端口占用..." -ForegroundColor Yellow
try {
    $port80 = Get-NetTCPConnection -LocalPort 80 -ErrorAction SilentlyContinue
    if ($port80) {
        Write-Host "✓ 端口80已被占用（正常，说明有服务在运行）" -ForegroundColor Green
    } else {
        Write-Host "⚠️  端口80未被占用" -ForegroundColor Yellow
    }
} catch {
    Write-Host "无法检查端口状态" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "================================" -ForegroundColor Green
Write-Host "测试完成" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

Read-Host "按任意键继续"