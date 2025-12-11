# How to Run Expense Tracker in Windows PowerShell

## Step-by-Step Instructions for Windows PowerShell

### Step 1: Open PowerShell

You can open PowerShell in several ways:
- **Method 1**: Press `Windows Key + X` → Select "Windows PowerShell" or "Terminal"
- **Method 2**: Press `Windows Key + R` → Type `powershell` → Press Enter
- **Method 3**: Right-click on the project folder → Select "Open in Terminal" or "Open PowerShell window here"
- **Method 4**: In VS Code, press `` Ctrl+` `` to open integrated terminal (defaults to PowerShell on Windows)

### Step 2: Navigate to Project Directory

If PowerShell didn't open in the project folder, navigate to it:

```powershell
cd "C:\Users\Akhil kumar\Downloads\expense tracker"
```

**Tip**: You can also type `cd ` (with a space) and then drag the folder from File Explorer into PowerShell to auto-fill the path.

### Step 3: Install Dependencies (First Time Only)

Run this command to install all required packages:

```powershell
npm install
```

Wait for the installation to complete. This may take 2-5 minutes depending on your internet speed.

### Step 4: Start JSON-Server (Backend)

You need **TWO PowerShell windows** running simultaneously.

**Open First PowerShell Window:**
1. Keep the current PowerShell window open, OR
2. Open a new PowerShell window (right-click folder → "Open in Terminal")
3. Navigate to the project folder if needed:
   ```powershell
   cd "C:\Users\Akhil kumar\Downloads\expense tracker"
   ```
4. Run this command:
   ```powershell
   npm run server
   ```

You should see output like:
```
\{^_^}/ hi!

Loading db.json
Done

Resources
http://localhost:3001/transactions
http://localhost:3001/budgets

Home
http://localhost:3001
```

**Keep this window open!** This is your backend server.

### Step 5: Start React Development Server

**Open Second PowerShell Window:**
1. Open a new PowerShell window (right-click folder → "Open in Terminal" again)
2. Navigate to the project folder:
   ```powershell
   cd "C:\Users\Akhil kumar\Downloads\expense tracker"
   ```
3. Run this command:
   ```powershell
   npm run dev
   ```

You should see output like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 6: Open in Browser

1. **Automatic**: PowerShell may show a clickable link - `Ctrl+Click` on `http://localhost:5173`
2. **Manual**: Open your browser and go to `http://localhost:5173`
3. **Quick**: Press `Windows Key + R` → Type `http://localhost:5173` → Press Enter

## PowerShell Tips & Tricks

### Using PowerShell Tabs (Windows Terminal)

If you're using **Windows Terminal** (Windows 11 or Windows Terminal app):

1. Open Windows Terminal
2. Run `npm run server` in the first tab
3. Click the **+** button or press `Ctrl+Shift+T` to open a new tab
4. Run `npm run dev` in the second tab
5. Switch between tabs using `Ctrl+Tab` or click on tabs

### Using PowerShell Split Panes

In Windows Terminal, you can split the window:

1. Press `Alt+Shift+D` to duplicate the current pane
2. Or right-click the tab → "Split Pane" → Choose direction
3. Run `npm run server` in one pane
4. Run `npm run dev` in the other pane

### Quick Commands Reference

| Action | PowerShell Command |
|--------|-------------------|
| Navigate to folder | `cd "path\to\folder"` |
| List files | `dir` or `ls` |
| Clear screen | `cls` or `Clear-Host` |
| Stop running process | `Ctrl+C` |
| Auto-complete path | Press `Tab` after typing part of path |

### Running Both Servers in One Window (Advanced)

You can run both servers in the same PowerShell window using background jobs:

```powershell
# Start JSON Server in background
Start-Job -ScriptBlock { Set-Location "C:\Users\Akhil kumar\Downloads\expense tracker"; npm run server }

# Start React Dev Server (foreground)
npm run dev
```

However, **it's recommended to use two separate windows** for easier monitoring and stopping.

## Stopping the Servers

To stop a server:
1. Click in the PowerShell window where the server is running
2. Press `Ctrl+C`
3. You may need to press `Ctrl+C` twice if it doesn't stop immediately

**Important**: Stop both servers when you're done:
- Stop JSON-Server (first window)
- Stop React Dev Server (second window)

## Troubleshooting

### Port Already in Use

If you see "port already in use" error:

**Check what's using the port:**
```powershell
netstat -ano | findstr :3001
netstat -ano | findstr :5173
```

**Kill the process:**
```powershell
# Replace <PID> with the number from the last column above
taskkill /PID <PID> /F
```

### Permission Errors

If you get permission errors, run PowerShell as Administrator:
1. Right-click PowerShell icon
2. Select "Run as Administrator"
3. Navigate to project folder and try again

### npm Command Not Found

If PowerShell says "npm is not recognized":
1. Make sure Node.js is installed: `node --version`
2. If Node.js is installed but npm doesn't work, restart PowerShell
3. Check if Node.js is in your PATH:
   ```powershell
   $env:PATH -split ';' | Select-String node
   ```

### Module Not Found Errors

If you see module errors:
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### JSON-Server Not Starting

Make sure `db.json` exists:
```powershell
Test-Path db.json
```

If it returns `False`, the file is missing. Check the project folder.

## Quick Start Script (Optional)

You can create a PowerShell script to start both servers:

**Create `start-servers.ps1` file:**
```powershell
# Start JSON Server in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run server"

# Start React Dev Server in new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; npm run dev"

Write-Host "Both servers are starting in separate windows..." -ForegroundColor Green
Write-Host "JSON Server: http://localhost:3001" -ForegroundColor Cyan
Write-Host "React App: http://localhost:5173" -ForegroundColor Cyan
```

**Run it:**
```powershell
.\start-servers.ps1
```

**Note**: If you get an execution policy error, run:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Visual Guide

```
┌─────────────────────────────────────┐
│   PowerShell Window 1               │
│   (JSON-Server)                     │
│                                     │
│   npm run server                    │
│   → Running on :3001                │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│   PowerShell Window 2               │
│   (React Dev Server)                │
│                                     │
│   npm run dev                       │
│   → Running on :5173                │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│   Browser                           │
│   http://localhost:5173             │
│   (Your App)                        │
└─────────────────────────────────────┘
```

## Summary

1. ✅ Open PowerShell in project folder
2. ✅ Run `npm install` (first time only)
3. ✅ Open **two** PowerShell windows
4. ✅ Window 1: `npm run server` (backend)
5. ✅ Window 2: `npm run dev` (frontend)
6. ✅ Open browser: `http://localhost:5173`
7. ✅ Stop servers with `Ctrl+C` when done

Both servers must be running for the app to work!






