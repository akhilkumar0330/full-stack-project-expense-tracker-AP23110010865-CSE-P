# Quick Start - Windows PowerShell

## Easiest Method: Use the Start Script

1. **Right-click** on `start-servers.ps1` in File Explorer
2. Select **"Run with PowerShell"**
3. If you see a security warning, type `Y` and press Enter
4. Two PowerShell windows will open automatically
5. Your browser will open to the app

That's it! 🎉

## Manual Method: Two PowerShell Windows

### Window 1 - Backend Server:
```powershell
cd "C:\Users\Akhil kumar\Downloads\expense tracker"
npm run server
```

### Window 2 - Frontend Server:
```powershell
cd "C:\Users\Akhil kumar\Downloads\expense tracker"
npm run dev
```

Then open: **http://localhost:5173**

## First Time Setup

If you haven't installed dependencies yet:
```powershell
cd "C:\Users\Akhil kumar\Downloads\expense tracker"
npm install
```

## Troubleshooting

**Script won't run?**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Port already in use?**
```powershell
# Find what's using the port
netstat -ano | findstr :3001
netstat -ano | findstr :5173

# Kill the process (replace <PID> with the number)
taskkill /PID <PID> /F
```

For detailed instructions, see **POWERSHELL_GUIDE.md**






