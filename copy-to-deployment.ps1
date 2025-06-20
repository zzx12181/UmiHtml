# copy-to-deployment.ps1 内容建议
Write-Host "开始准备IIS部署文件..."

# 清理并创建部署文件夹
if (Test-Path "iis-deployment") {
    Remove-Item -Recurse -Force "iis-deployment"
}
New-Item -ItemType Directory -Force -Path "iis-deployment"

# 复制standalone构建文件
Write-Host "复制Next.js standalone文件..."
Copy-Item -Recurse ".next-prod/standalone/*" "iis-deployment/"

# 复制静态文件
Write-Host "复制静态资源文件..."
if (Test-Path ".next-prod/static") {
    New-Item -ItemType Directory -Force -Path "iis-deployment/.next-prod"
    Copy-Item -Recurse ".next-prod/static" "iis-deployment/.next-prod/"
}

# 复制public文件夹
Write-Host "复制public资源..."
if (Test-Path "public") {
    Copy-Item -Recurse "public/*" "iis-deployment/"
}

# 复制web.config
Write-Host "复制IIS配置文件..."
Copy-Item "web.config" "iis-deployment/"

Write-Host "部署文件准备完成！"
Write-Host "请将 'iis-deployment' 文件夹上传到IIS服务器"