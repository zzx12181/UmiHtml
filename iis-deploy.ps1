Write-Host "Starting deployment package build"

$folder = "iis-deploy"

if (Test-Path $folder) {
    Remove-Item $folder -Recurse -Force
}

New-Item -ItemType Directory -Path $folder

Write-Host "Building project"
npm run build

Write-Host "Copying files"

# Copy standalone build files
Copy-Item ".next-prod" "$folder\.next-prod" -Recurse

# Copy source code files
Copy-Item "public" "$folder\public" -Recurse
Copy-Item "app" "$folder\app" -Recurse
Copy-Item "node_modules" "$folder\node_modules" -Recurse
Copy-Item "package.json" "$folder\package.json"
Copy-Item "next.config.mjs" "$folder\next.config.mjs"
Copy-Item "ecosystem.config.js" "$folder\ecosystem.config.js"

if (Test-Path "lib") {
    Copy-Item "lib" "$folder\lib" -Recurse
}

if (Test-Path "components") {
    Copy-Item "components" "$folder\components" -Recurse
}

# Copy and process static files
Write-Host "Processing static files..."

# Create direct access path for static files in IIS
if (Test-Path ".next-prod\static") {
    $staticSource = ".next-prod\static"
    $staticDest = "$folder\_next\static"
    New-Item -ItemType Directory -Path "$folder\_next" -Force
    Copy-Item $staticSource $staticDest -Recurse -Force
    Write-Host "Static files copied to $staticDest"
}

# Ensure standalone mode static files are in correct location
if (Test-Path ".next-prod\standalone") {
    $standaloneStatic = "$folder\.next-prod\standalone\.next\static"
    if (Test-Path ".next-prod\static") {
        New-Item -ItemType Directory -Path "$folder\.next-prod\standalone\.next" -Force
        Copy-Item ".next-prod\static" "$folder\.next-prod\standalone\.next\static" -Recurse -Force
        Write-Host "Standalone static files copied"
    }
    
    # Copy public files to standalone directory
    if (Test-Path "public") {
        Copy-Item "public\*" "$folder\.next-prod\standalone\public\" -Recurse -Force
        Write-Host "Public files copied to standalone directory"
    }
}

if (Test-Path "web.config") {
    Copy-Item "web.config" "$folder\web.config"
}

if (Test-Path "deploy.ps1") {
    Copy-Item "deploy.ps1" "$folder\deploy.ps1"
}

Write-Host "Creating startup script..."

# Create startup script
$startScriptLines = @(
    "@echo off",
    "echo Starting Next.js application...",
    "cd /d ""%~dp0""",
    "if exist ""ecosystem.config.js"" (",
    "    pm2 start ecosystem.config.js --env production",
    "    echo Application started with PM2",
    ") else (",
    "    npm start",
    ")",
    "pause"
)

$startScript = $startScriptLines -join "`r`n"
$startScript | Out-File -FilePath "$folder\start.bat" -Encoding utf8

Write-Host "Deployment package created: $folder"
Write-Host ""
Write-Host "Next steps:"
Write-Host "1. Ensure Node.js and PM2 are installed: npm install -g pm2"
Write-Host "2. Run start.bat in the IIS deployment directory"
Write-Host "3. Verify localhost:3000 is running correctly"
Write-Host "4. Check if IIS site is properly proxying" 