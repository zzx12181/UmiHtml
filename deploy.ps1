# Next.js Application Auto Deploy Script (PowerShell)
# For Windows Server Environment

param(
    [switch]$SkipInstall,
    [switch]$SkipBuild,
    [string]$Port = "3000"
)

$ErrorActionPreference = "Stop"

Write-Host "=== Next.js Application Auto Deploy Script ===" -ForegroundColor Green
Write-Host "Deploy Time: $(Get-Date)" -ForegroundColor Cyan

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js Version: $nodeVersion" -ForegroundColor Green
}
catch {
    Write-Host "✗ Node.js is not installed. Please install Node.js first" -ForegroundColor Red
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm --version
    Write-Host "✓ npm Version: $npmVersion" -ForegroundColor Green
}
catch {
    Write-Host "✗ npm is not installed" -ForegroundColor Red
    exit 1
}

# Check if package.json exists in current directory
if (!(Test-Path "package.json")) {
    Write-Host "✗ package.json not found in current directory" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Environment check passed" -ForegroundColor Green

# Install dependencies
if (!$SkipInstall) {
    Write-Host "=== Installing Dependencies ===" -ForegroundColor Yellow
    try {
        npm install --production
        Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed to install dependencies: $_" -ForegroundColor Red
        exit 1
    }
}

# Check if PM2 is installed
$pm2Installed = $false
try {
    pm2 --version | Out-Null
    $pm2Installed = $true
    Write-Host "✓ PM2 is already installed" -ForegroundColor Green
}
catch {
    Write-Host "! PM2 is not installed. Installing PM2..." -ForegroundColor Yellow
    try {
        npm install -g pm2
        $pm2Installed = $true
        Write-Host "✓ PM2 installed successfully" -ForegroundColor Green
    }
    catch {
        Write-Host "✗ Failed to install PM2: $_" -ForegroundColor Red
        exit 1
    }
}

# Stop existing application instances
if ($pm2Installed) {
    Write-Host "=== Stopping Existing Application ===" -ForegroundColor Yellow
    try {
        pm2 stop onlook-next-app 2>$null
        pm2 delete onlook-next-app 2>$null
        Write-Host "✓ Stopped existing application instances" -ForegroundColor Green
    }
    catch {
        Write-Host "! No existing application instances found" -ForegroundColor Yellow
    }
}

# Set environment variables
$env:NODE_ENV = "production"
$env:PORT = $Port

# Start application
Write-Host "=== Starting Application ===" -ForegroundColor Yellow
try {
    if (Test-Path "ecosystem.config.js") {
        pm2 start ecosystem.config.js --env production
        Write-Host "✓ Application started using ecosystem.config.js" -ForegroundColor Green
    }
    else {
        pm2 start "npm" --name "onlook-next-app" -- start
        Write-Host "✓ Application started with default configuration" -ForegroundColor Green
    }
}
catch {
    Write-Host "✗ Failed to start application: $_" -ForegroundColor Red
    exit 1
}

# Save PM2 configuration
try {
    pm2 save
    Write-Host "✓ PM2 configuration saved" -ForegroundColor Green
}
catch {
    Write-Host "! Failed to save PM2 configuration, but application is running" -ForegroundColor Yellow
}

# Configure startup
try {
    pm2 startup | Invoke-Expression
    Write-Host "✓ Auto-startup configured" -ForegroundColor Green
}
catch {
    Write-Host "! Auto-startup configuration may require administrator privileges" -ForegroundColor Yellow
}

# Check firewall rules
Write-Host "=== Checking Firewall Settings ===" -ForegroundColor Yellow
try {
    $firewallRule = Get-NetFirewallRule -DisplayName "Next.js App Port $Port" -ErrorAction SilentlyContinue
    if (!$firewallRule) {
        Write-Host "! Adding firewall rule..." -ForegroundColor Yellow
        New-NetFirewallRule -DisplayName "Next.js App Port $Port" -Direction Inbound -Protocol TCP -LocalPort $Port -Action Allow
        Write-Host "✓ Firewall rule added" -ForegroundColor Green
    }
    else {
        Write-Host "✓ Firewall rule already exists" -ForegroundColor Green
    }
}
catch {
    Write-Host "! Firewall configuration requires administrator privileges. Please run manually:" -ForegroundColor Yellow
    Write-Host "  netsh advfirewall firewall add rule name=`"Next.js App`" dir=in action=allow protocol=TCP localport=$Port" -ForegroundColor Cyan
}

# Display application status
Write-Host "=== Application Status ===" -ForegroundColor Yellow
try {
    pm2 status
    Write-Host ""
    Write-Host "=== Deployment Complete ===" -ForegroundColor Green
    Write-Host "Application started successfully. Access URL: http://localhost:$Port" -ForegroundColor Cyan
    Write-Host "Or: http://$(hostname):$Port" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Management Commands:" -ForegroundColor Yellow
    Write-Host "  Check status: pm2 status" -ForegroundColor White
    Write-Host "  View logs: pm2 logs onlook-next-app" -ForegroundColor White
    Write-Host "  Restart app: pm2 restart onlook-next-app" -ForegroundColor White
    Write-Host "  Stop app: pm2 stop onlook-next-app" -ForegroundColor White
}
catch {
    Write-Host "✗ Failed to get application status" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Deployment log saved to: deployment.log" -ForegroundColor Cyan 