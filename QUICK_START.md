# Quick Start Guide

## Step 1: Install Dependencies

Open your terminal in the project directory and run:
```bash
npm install
```

This will install all required dependencies including:
- React and React DOM
- React Router DOM
- Axios
- Tailwind CSS
- JSON-Server
- React Toastify
- React Icons
- date-fns

## Step 2: Start JSON-Server

In your first terminal window, run:
```bash
npm run server
```

This starts the JSON-Server backend on `http://localhost:3001`

The server uses `db.json` as the database file, which contains sample data.

## Step 3: Start React Development Server

In a second terminal window, run:
```bash
npm run dev
```

The React app will start on `http://localhost:5173`

## Step 4: Open in Browser

Navigate to `http://localhost:5173` in your web browser.

## Features to Try

1. **Dashboard** - View your financial summary and budget status
2. **Add Transaction** - Click "Add Transaction" to record income or expenses
3. **View Transactions** - See all your transactions with filtering options
4. **Set Budgets** - Create monthly budgets by category
5. **Edit/Delete** - Use the action buttons to modify or remove entries

## Troubleshooting

- **Port already in use**: If port 3001 or 5173 is already in use, you may need to stop other applications or change the ports in the configuration files.
- **CORS errors**: Make sure JSON-Server is running before starting the React app.
- **Data not loading**: Verify that both servers are running and check the browser console for errors.

## Notes

- The `db.json` file is your database. All changes are saved here.
- You can modify `db.json` directly, but changes will be reset when you restart JSON-Server unless you save them.
- The app includes sample data to help you get started.






