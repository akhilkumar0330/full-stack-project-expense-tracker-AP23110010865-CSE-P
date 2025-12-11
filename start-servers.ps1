# Expense Tracker - Start Servers Script
# This script starts both JSON-Server and React Dev Server in separate PowerShell windows

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Expense Tracker - Starting Servers" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Get the script directory
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start JSON Server in a new PowerShell window
Write-Host "Starting JSON Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath'; Write-Host 'JSON Server Starting...' -ForegroundColor Green; npm run server"

# Wait a moment
Start-Sleep -Seconds 2

# Start React Dev Server in a new PowerShell window
Write-Host "Starting React Dev Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$scriptPath'; Write-Host 'React Dev Server Starting...' -ForegroundColor Green; npm run dev"

# Wait a moment
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  Servers are starting!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "JSON Server:    http://localhost:3001" -ForegroundColor Cyan
Write-Host "React App:      http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Two PowerShell windows have been opened." -ForegroundColor White
Write-Host "Keep both windows open while using the app." -ForegroundColor White
Write-Host ""
Write-Host "To stop servers, press Ctrl+C in each window." -ForegroundColor Yellow
Write-Host ""
Write-Host "Opening browser in 5 seconds..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Open browser
Start-Process "http://localhost:5173"






