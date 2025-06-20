# UDI系统 - IIS部署检查脚本
Write-Host "================================" -ForegroundColor Green
Write-Host "     IIS部署检查脚本" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

Write-Host "检查文件结构..." -ForegroundColor Yellow
Write-Host ""

$hasError = $false

# 检查必要文件
$requiredFiles = @(
    @{Name="server.js"; Description="Node.js服务器入口"},
    @{Name="web.config"; Description="IIS配置文件"},
    @{Name="package.json"; Description="项目依赖"},
    @{Name="next.config.mjs"; Description="Next.js配置"}
)

$requiredDirs = @(
    @{Name=".next-prod"; Description="构建输出目录"},
    @{Name="public"; Description="静态文件目录"},
    @{Name="node_modules"; Description="运行时依赖"},
    @{Name="app"; Description="应用源码"}
)

$counter = 1
$total = $requiredFiles.Count + $requiredDirs.Count + 2

# 检查文件
foreach ($file in $requiredFiles) {
    Write-Host "[$counter/$total] 检查 $($file.Name)..." -ForegroundColor Cyan
    if (Test-Path $file.Name) {
        Write-Host "✓ $($file.Name) 存在" -ForegroundColor Green
    } else {
        Write-Host "✗ $($file.Name) 缺失 - $($file.Description)" -ForegroundColor Red
        $hasError = $true
    }
    $counter++
}

# 检查目录
foreach ($dir in $requiredDirs) {
    Write-Host "[$counter/$total] 检查 $($dir.Name)..." -ForegroundColor Cyan
    if (Test-Path $dir.Name -PathType Container) {
        Write-Host "✓ $($dir.Name) 目录存在" -ForegroundColor Green
    } else {
        Write-Host "✗ $($dir.Name) 目录缺失 - $($dir.Description)" -ForegroundColor Red
        $hasError = $true
    }
    $counter++
}

Write-Host ""
Write-Host "检查Node.js环境..." -ForegroundColor Yellow
$counter++
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js 可用 - 版本: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js 未安装或不在PATH中" -ForegroundColor Red
    $hasError = $true
}

Write-Host ""
Write-Host "检查依赖包..." -ForegroundColor Yellow
$counter++
if (Test-Path "node_modules\next") {
    Write-Host "✓ Next.js 依赖已安装" -ForegroundColor Green
} else {
    Write-Host "✗ Next.js 依赖缺失，请运行: npm install" -ForegroundColor Red
    $hasError = $true
}

Write-Host ""
if ($hasError) {
    Write-Host "================================" -ForegroundColor Red
    Write-Host "❌ 部署检查失败！" -ForegroundColor Red
    Write-Host "请修复上述问题后重试" -ForegroundColor Red
    Write-Host "================================" -ForegroundColor Red
} else {
    Write-Host "================================" -ForegroundColor Green
    Write-Host "✅ 部署检查通过！" -ForegroundColor Green
    Write-Host "所有必要文件都已就位" -ForegroundColor Green
    Write-Host "================================" -ForegroundColor Green
    Write-Host "下一步：在IIS中配置网站" -ForegroundColor Yellow
}

# 显示当前目录内容
Write-Host ""
Write-Host "当前目录内容:" -ForegroundColor Yellow
Get-ChildItem | Format-Table Name, @{Name="Type";Expression={if($_.PSIsContainer){"目录"}else{"文件"}}}, Length -AutoSize

Read-Host "按任意键继续"