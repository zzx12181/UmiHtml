# 验证web.config文件格式
Write-Host "验证web.config文件..." -ForegroundColor Yellow

$webConfigPath = "web.config"

if (-not (Test-Path $webConfigPath)) {
    Write-Host "错误: web.config文件不存在！" -ForegroundColor Red
    exit 1
}

try {
    [xml]$xml = Get-Content $webConfigPath -Encoding UTF8
    Write-Host "✓ XML格式正确" -ForegroundColor Green
    
    # 检查关键节点
    if ($xml.configuration.'system.webServer'.handlers) {
        Write-Host "✓ handlers节点存在" -ForegroundColor Green
    }
    
    if ($xml.configuration.'system.webServer'.rewrite) {
        Write-Host "✓ rewrite节点存在" -ForegroundColor Green
    }
    
    if ($xml.configuration.'system.webServer'.iisnode) {
        Write-Host "✓ iisnode节点存在" -ForegroundColor Green
    }
    
    Write-Host "web.config验证通过！" -ForegroundColor Green
}
catch {
    Write-Host "错误: XML格式不正确" -ForegroundColor Red
    Write-Host "错误详情: $($_.Exception.Message)" -ForegroundColor Red
    
    Write-Host "建议使用简化版本的web.config" -ForegroundColor Yellow
}

Read-Host "按任意键继续"# 验证web.config文件格式
Write-Host "验证web.config文件..." -ForegroundColor Yellow

$webConfigPath = "web.config"

if (-not (Test-Path $webConfigPath)) {
    Write-Host "错误: web.config文件不存在！" -ForegroundColor Red
    exit 1
}

try {
    [xml]$xml = Get-Content $webConfigPath -Encoding UTF8
    Write-Host "✓ XML格式正确" -ForegroundColor Green
    
    # 检查关键节点
    if ($xml.configuration.'system.webServer'.handlers) {
        Write-Host "✓ handlers节点存在" -ForegroundColor Green
    }
    
    if ($xml.configuration.'system.webServer'.rewrite) {
        Write-Host "✓ rewrite节点存在" -ForegroundColor Green
    }
    
    if ($xml.configuration.'system.webServer'.iisnode) {
        Write-Host "✓ iisnode节点存在" -ForegroundColor Green
    }
    
    Write-Host "web.config验证通过！" -ForegroundColor Green
}
catch {
    Write-Host "错误: XML格式不正确" -ForegroundColor Red
    Write-Host "错误详情: $($_.Exception.Message)" -ForegroundColor Red
    
    Write-Host "建议使用简化版本的web.config" -ForegroundColor Yellow
}

Read-Host "按任意键继续"