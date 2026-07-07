$ErrorActionPreference = "Stop"

$root = Resolve-Path (Join-Path $PSScriptRoot "..")
$frontend = Join-Path $root "frontend"

Write-Host "Starting preview API on http://127.0.0.1:8080/api/platform/health"
Start-Process powershell -WindowStyle Hidden -WorkingDirectory $frontend -ArgumentList "-NoExit", "-Command", "`$env:API_PORT='8080'; npm run api"

Write-Host "Starting frontend preview on http://127.0.0.1:5188"
Start-Process powershell -WindowStyle Hidden -WorkingDirectory $frontend -ArgumentList "-NoExit", "-Command", "`$env:PORT='5188'; npm run dev"

Write-Host "Preview startup commands issued. Wait a few seconds, then run scripts/check-preview.ps1."
