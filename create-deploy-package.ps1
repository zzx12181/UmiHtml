# Create deployment package script
# This script creates a deployment folder with all necessary files

Write-Host "=== Creating Deployment Package ===" -ForegroundColor Green

$deployFolder = "deploy-package"
$currentPath = Get-Location

# Create deployment folder
if (Test-Path $deployFolder) {
    Write-Host "Removing old deployment folder..." -ForegroundColor Yellow
    Remove-Item $deployFolder -Recurse -Force
}

Write-Host "Creating deployment folder..." -ForegroundColor Cyan
New-Item -ItemType Directory -Path $deployFolder | Out-Null

# Build project
Write-Host "Building project..." -ForegroundColor Cyan
npm run build

# Copy necessary files and folders
Write-Host "Copying files..." -ForegroundColor Cyan

# Copy core directories
Write-Host "Copying core directories..." -ForegroundColor Yellow
Copy-Item ".next" "$deployFolder\.next" -Recurse -Force
if (Test-Path ".next-prod") {
    Copy-Item ".next-prod" "$deployFolder\.next-prod" -Recurse -Force
}
Copy-Item "public" "$deployFolder\public" -Recurse -Force
Copy-Item "app" "$deployFolder\app" -Recurse -Force
if (Test-Path "lib") {
    Copy-Item "lib" "$deployFolder\lib" -Recurse -Force
}
Copy-Item "node_modules" "$deployFolder\node_modules" -Recurse -Force

# Copy configuration files
Write-Host "Copying configuration files..." -ForegroundColor Yellow
$configFiles = @(
    "package.json",
    "package-lock.json", 
    "next.config.mjs",
    "next-env.d.ts",
    "tsconfig.json",
    "tailwind.config.ts",
    "postcss.config.mjs",
    "components.json",
    "ecosystem.config.js"
)

foreach ($file in $configFiles) {
    if (Test-Path $file) {
        Copy-Item $file "$deployFolder\$file"
        Write-Host "  ✓ $file" -ForegroundColor Green
    } else {
        Write-Host "  ! $file not found, skipping" -ForegroundColor Yellow
    }
}

# Copy IIS configuration file (if exists)
if (Test-Path "web.config") {
    Copy-Item "web.config" "$deployFolder\web.config"
    Write-Host "  ✓ web.config" -ForegroundColor Green
} else {
    Write-Host "  ! web.config not found, skipping" -ForegroundColor Yellow
}

# Copy deployment scripts
Write-Host "Copying deployment scripts..." -ForegroundColor Yellow
Copy-Item "deploy.ps1" "$deployFolder\deploy.ps1"
Copy-Item "deploy.bat" "$deployFolder\deploy.bat"

# Create environment configuration file
Write-Host "Creating environment configuration..." -ForegroundColor Yellow
$envContent = @"
# Production environment configuration
NODE_ENV=production
PORT=3000

# Add database connection if needed
# DATABASE_URL=your_database_url

# Add other environment variables if needed
"@

$envContent | Out-File -FilePath "$deployFolder\.env.production" -Encoding UTF8

# Create service management script
Write-Host "Creating service management script..." -ForegroundColor Yellow
$serviceScriptContent = @"
@echo off
chcp 65001 >nul
title Application Service Manager

:menu
cls
echo ================================
echo   Application Service Manager
echo ================================
echo 1. View application status
echo 2. Start application
echo 3. Stop application
echo 4. Restart application
echo 5. View logs
echo 6. Exit
echo ================================
set /p choice=Please select an option (1-6): 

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

# Create README file
$readmeContent = @"
# Deployment Instructions

## Included Files and Directories
This deployment package contains the following files and directories:
- .next (Next.js build files)
- .next-prod (Production build files, if exists)
- app (Application directory)
- lib (Library directory, if exists)
- node_modules (Dependencies)
- public (Static assets)
- .env.production (Production environment variables)
- components.json (Component configuration)
- ecosystem.config.js (PM2 configuration)
- next.config.mjs (Next.js configuration)
- next-env.d.ts (TypeScript declaration file)
- package.json (Project configuration)
- package-lock.json (Dependency lock file)
- postcss.config.mjs (PostCSS configuration)
- tailwind.config.ts (Tailwind CSS configuration)
- tsconfig.json (TypeScript configuration)
- web.config (IIS configuration, if exists)
- service-manager.bat (Service management script)

## Prerequisites
- Windows Server
- Node.js (LTS version recommended)
- npm
- PM2 (will be installed automatically)

## Deployment Steps

### Method 1: Using batch file (Recommended)
1. Upload the entire deploy-package folder to the server
2. Run deploy.bat by double-clicking
3. Wait for deployment to complete

### Method 2: Using PowerShell
1. Open PowerShell with administrator privileges
2. Navigate to deployment folder: cd deploy-package
3. Execute: powershell -ExecutionPolicy Bypass -File deploy.ps1

### Method 3: Manual deployment
1. Dependencies are already included (node_modules)
2. Install PM2: npm install -g pm2
3. Start application: pm2 start ecosystem.config.js --env production
4. Save configuration: pm2 save
5. Setup auto-startup: pm2 startup

## Management Commands
- Check status: pm2 status
- View logs: pm2 logs onlook-next-app
- Restart app: pm2 restart onlook-next-app
- Stop app: pm2 stop onlook-next-app
- Run service manager: Double-click service-manager.bat

## Accessing the Application
After successful deployment, access the application at: http://ServerIP:3000

## IIS Integration (if using IIS)
If web.config is included, you can use IIS reverse proxy:
1. Install IIS URL Rewrite module
2. Place deployment package in IIS website directory
3. Configure web.config for reverse proxy to port 3000

## Firewall Settings
If you cannot access the application, ensure port 3000 is open:
netsh advfirewall firewall add rule name="Next.js App" dir=in action=allow protocol=TCP localport=3000

## Troubleshooting
1. If deployment fails, check Node.js version compatibility
2. View PM2 logs: pm2 logs onlook-next-app --lines 50
3. Ensure server has sufficient memory and disk space
4. Use service-manager.bat for convenient management
"@

$readmeContent | Out-File -FilePath "$deployFolder\README.md" -Encoding UTF8

# Verify file copying
Write-Host "=== Verifying Deployment Package Contents ===" -ForegroundColor Cyan
$deployedFiles = Get-ChildItem $deployFolder -Recurse | Measure-Object
$deployedSize = Get-ChildItem $deployFolder -Recurse | Measure-Object -Property Length -Sum

Write-Host "=== Deployment Package Created Successfully ===" -ForegroundColor Green
Write-Host "Deployment folder: $deployFolder" -ForegroundColor Yellow
Write-Host "Total files: $($deployedFiles.Count)" -ForegroundColor Yellow
Write-Host "Folder size: $([math]::Round($deployedSize.Sum / 1MB, 2)) MB" -ForegroundColor Yellow
Write-Host ""
Write-Host "Main directories and files included:" -ForegroundColor Cyan
$mainItems = @(".next", ".next-prod", "app", "lib", "node_modules", "public", "package.json", "ecosystem.config.js", "web.config", "service-manager.bat")
foreach ($item in $mainItems) {
    if (Test-Path "$deployFolder\$item") {
        Write-Host "  ✓ $item" -ForegroundColor Green
    } else {
        Write-Host "  ! $item (not found)" -ForegroundColor Yellow
    }
}
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "1. Compress the '$deployFolder' folder and upload to server" -ForegroundColor White
Write-Host "2. Extract on server and run deploy.bat" -ForegroundColor White
Write-Host "3. Or refer to README.md for detailed deployment steps" -ForegroundColor White
Write-Host "4. Use service-manager.bat for application management" -ForegroundColor White 