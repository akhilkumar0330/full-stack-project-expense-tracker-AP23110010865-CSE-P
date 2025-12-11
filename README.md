# Expense Tracker - Personal Finance Management App

A comprehensive personal finance management application built with React.js that helps users track income and expenses, categorize transactions, view monthly summaries, and set budgets.

## Features

- **Transaction Management**: Full CRUD operations for income and expense transactions
- **Budget Management**: Create and manage monthly budgets by category
- **Dashboard**: View monthly summaries with income, expenses, and balance
- **Budget Tracking**: Visual progress bars showing budget status and spending
- **Category Filtering**: Filter transactions by type and category
- **Monthly Views**: View transactions and budgets by month
- **Responsive Design**: Clean, modern UI built with Tailwind CSS

## Tech Stack

- **React.js** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Navigation
- **Axios** - HTTP client for API requests
- **JSON-Server** - Mock backend API
- **Tailwind CSS** - Styling
- **React Toastify** - Notifications
- **React Icons** - Icon library
- **date-fns** - Date utilities

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Start JSON-Server (Backend)

In one terminal window, start the JSON-Server:
```bash
npm run server
```

The server will run on `http://localhost:3001`

### Start React Development Server

In another terminal window, start the React app:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
expense-tracker/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   ├── AddTransaction.jsx
│   │   ├── EditTransaction.jsx
│   │   ├── Budgets.jsx
│   │   ├── AddBudget.jsx
│   │   └── EditBudget.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   └── helpers.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── db.json
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## API Endpoints

### Transactions
- `GET /transactions` - Get all transactions
- `GET /transactions/:id` - Get transaction by ID
- `POST /transactions` - Create new transaction
- `PUT /transactions/:id` - Update transaction
- `DELETE /transactions/:id` - Delete transaction

### Budgets
- `GET /budgets` - Get all budgets
- `GET /budgets/:id` - Get budget by ID
- `POST /budgets` - Create new budget
- `PUT /budgets/:id` - Update budget
- `DELETE /budgets/:id` - Delete budget

## Usage

1. **Dashboard**: View your monthly financial summary, budget status, and recent transactions
2. **Transactions**: Add, edit, delete, and filter your income and expense transactions
3. **Budgets**: Set monthly budgets by category and track your spending against them

## Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

## License

This project is open source and available for educational purposes.






