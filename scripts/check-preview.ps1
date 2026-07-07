$ErrorActionPreference = "Stop"

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$frontend = Join-Path $root "frontend"

Write-Host "Checking preview health endpoint..."
$health = Invoke-RestMethod -Uri "http://127.0.0.1:8080/api/platform/health" -TimeoutSec 5
$health | ConvertTo-Json -Depth 5

Write-Host "Checking frontend page..."
$page = Invoke-WebRequest -Uri "http://127.0.0.1:5188" -UseBasicParsing -TimeoutSec 5
Write-Host ("Frontend HTTP status: " + $page.StatusCode)

Write-Host "Checking JavaScript syntax..."
Push-Location $frontend
node --check "src/main.js"
node --check "scripts/preview-api.mjs"
Pop-Location

Write-Host "Preview checks finished."
