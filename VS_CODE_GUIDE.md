# How to Run Expense Tracker in VS Code

## Step-by-Step Instructions

### Step 1: Open the Project in VS Code

1. Open **Visual Studio Code**
2. Go to **File** → **Open Folder** (or press `Ctrl+K Ctrl+O`)
3. Navigate to and select the `expense tracker` folder
4. Click **Select Folder**

### Step 2: Open the Integrated Terminal

You have several options:
- Press `` Ctrl+` `` (backtick key) to toggle the terminal
- Go to **Terminal** → **New Terminal** from the menu
- Right-click in the Explorer and select **Open in Integrated Terminal**

### Step 3: Install Dependencies

In the VS Code terminal, run:
```bash
npm install
```

Wait for all packages to install. This may take a few minutes.

### Step 4: Start JSON-Server (Backend)

You need to run two servers simultaneously. VS Code allows you to have multiple terminal instances.

**Option A: Split Terminal (Recommended)**
1. After the first terminal opens, click the **+** button (or press `Ctrl+Shift+` `) to create a new terminal tab
2. In the first terminal, run:
   ```bash
   npm run server
   ```
3. You should see: `JSON Server is running on http://localhost:3001`

**Option B: Use Terminal Split View**
1. Right-click on the terminal tab
2. Select **Split Terminal**
3. Run `npm run server` in one split

### Step 5: Start React Development Server

In the second terminal (or second split), run:
```bash
npm run dev
```

You should see output like:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 6: Open in Browser

1. **Automatic**: VS Code may show a notification to open the browser
2. **Manual**: 
   - Press `Ctrl+Click` on the `http://localhost:5173` link in the terminal
   - Or copy the URL and paste it in your browser
   - Or press `Ctrl+Shift+P` → type "Simple Browser" → Enter URL

## VS Code Tips

### Running Both Servers Easily

**Create a Task Configuration** (Optional but helpful):

1. Create `.vscode/tasks.json` file in your project root:
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start JSON Server",
      "type": "shell",
      "command": "npm run server",
      "isBackground": true,
      "problemMatcher": []
    },
    {
      "label": "Start React Dev Server",
      "type": "shell",
      "command": "npm run dev",
      "isBackground": true,
      "problemMatcher": []
    },
    {
      "label": "Start All Servers",
      "dependsOn": [
        "Start JSON Server",
        "Start React Dev Server"
      ],
      "problemMatcher": []
    }
  ]
}
```

2. Press `Ctrl+Shift+P` → type "Tasks: Run Task" → select "Start All Servers"

### Terminal Management

- **Multiple Terminals**: Use the dropdown next to the `+` button to switch between terminals
- **Kill Terminal**: Click the trash icon or type `exit` in the terminal
- **Clear Terminal**: Right-click in terminal → **Clear** or press `Ctrl+K`

### Debugging

If you encounter issues:

1. **Check Terminal Output**: Look for error messages in red
2. **Check Ports**: Make sure ports 3001 and 5173 are not in use
3. **Restart Servers**: Stop both servers (`Ctrl+C`) and restart them
4. **Clear Cache**: Delete `node_modules` and run `npm install` again

### Recommended VS Code Extensions

For better development experience, consider installing:

- **ES7+ React/Redux/React-Native snippets** - Code snippets
- **Prettier - Code formatter** - Auto-format code
- **ESLint** - Code linting
- **Tailwind CSS IntelliSense** - Tailwind autocomplete
- **Auto Rename Tag** - Automatically rename paired HTML/JSX tags

## Quick Commands Reference

| Action | Command |
|--------|---------|
| Open Terminal | `` Ctrl+` `` |
| New Terminal | `Ctrl+Shift+` ` |
| Split Terminal | Right-click terminal tab → Split |
| Stop Server | `Ctrl+C` |
| Clear Terminal | `Ctrl+K` |

## Troubleshooting

### Port Already in Use

If you see "port already in use" error:
1. Find the process using the port:
   ```bash
   # For Windows PowerShell
   netstat -ano | findstr :3001
   netstat -ano | findstr :5173
   ```
2. Kill the process or change the port in configuration files

### Module Not Found Errors

If you see module errors:
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again

### JSON-Server Not Starting

Make sure `db.json` exists in the project root. If it doesn't, the server won't start.

## Stopping the Servers

To stop the servers:
1. Click in the terminal where the server is running
2. Press `Ctrl+C`
3. Repeat for the other terminal

Both servers need to be running for the app to work properly!






