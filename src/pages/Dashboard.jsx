import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { transactionsAPI, budgetsAPI, monthlyIncomeAPI } from '../services/api'
import {
  formatCurrency,
  getCurrentMonth,
  calculateMonthlySummary,
  getCategoryTotals,
  getBudgetStatus,
} from '../utils/helpers'
import { FaArrowUp, FaArrowDown, FaWallet, FaPlus, FaChartBar, FaEdit } from 'react-icons/fa'
import { toast } from 'react-toastify'

const Dashboard = () => {
  const [transactions, setTransactions] = useState([])
  const [budgets, setBudgets] = useState([])
  const [monthlyIncome, setMonthlyIncome] = useState(null)
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth())
  const [loading, setLoading] = useState(true)
  const [showIncomeModal, setShowIncomeModal] = useState(false)
  const [incomeAmount, setIncomeAmount] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  useEffect(() => {
    if (!loading && transactions.length >= 0) {
      fetchMonthlyIncome()
    }
  }, [selectedMonth])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [transactionsRes, budgetsRes] = await Promise.all([
        transactionsAPI.getAll(),
        budgetsAPI.getAll(),
      ])
      setTransactions(transactionsRes.data)
      setBudgets(budgetsRes.data)
      // Fetch monthly income after transactions are loaded
      await fetchMonthlyIncome(transactionsRes.data)
    } catch (error) {
      toast.error('Failed to load data')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMonthlyIncome = async (transactionsData = null) => {
    try {
      const response = await monthlyIncomeAPI.getByMonth(selectedMonth)
      const txns = transactionsData || transactions
      
      if (response.data && response.data.length > 0) {
        setMonthlyIncome(response.data[0])
        setIncomeAmount(response.data[0].amount.toString())
      } else {
        setMonthlyIncome(null)
        // Calculate from transactions if no manual income set
        const monthTransactions = txns.filter((t) => {
          const transactionDate = new Date(t.date)
          const monthStart = new Date(`${selectedMonth}-01`)
          const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0)
          return transactionDate >= monthStart && transactionDate <= monthEnd
        })
        const calculatedIncome = monthTransactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0)
        setIncomeAmount(calculatedIncome > 0 ? calculatedIncome.toString() : '')
      }
    } catch (error) {
      console.error('Failed to fetch monthly income:', error)
    }
  }

  const handleSaveIncome = async () => {
    try {
      const amount = parseFloat(incomeAmount)
      if (isNaN(amount) || amount < 0) {
        toast.error('Please enter a valid amount')
        return
      }

      if (monthlyIncome) {
        // Update existing
        await monthlyIncomeAPI.update(monthlyIncome.id, {
          month: selectedMonth,
          amount: amount,
        })
        toast.success('Income updated successfully')
      } else {
        // Create new
        await monthlyIncomeAPI.create({
          month: selectedMonth,
          amount: amount,
        })
        toast.success('Income set successfully')
      }
      
      setShowIncomeModal(false)
      await fetchData()
    } catch (error) {
      toast.error('Failed to save income')
      console.error(error)
    }
  }

  const summary = calculateMonthlySummary(transactions, selectedMonth, monthlyIncome?.amount)
  const categoryTotals = getCategoryTotals(transactions, selectedMonth)
  const budgetStatus = getBudgetStatus(
    budgets.filter((b) => b.month === selectedMonth),
    categoryTotals
  )

  const recentTransactions = transactions
    .filter((t) => {
      const transactionDate = new Date(t.date)
      const monthStart = new Date(`${selectedMonth}-01`)
      const monthEnd = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0)
      return transactionDate >= monthStart && transactionDate <= monthEnd
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Link
            to="/transactions/add"
            className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <FaPlus />
            <span>Add Transaction</span>
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md relative">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-gray-600 text-sm">Total Income</p>
                <button
                  onClick={() => setShowIncomeModal(true)}
                  className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50 transition-colors"
                  title="Edit Income"
                >
                  <FaEdit className="text-sm" />
                </button>
              </div>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(summary.income)}</p>
              {monthlyIncome && (
                <p className="text-xs text-gray-500 mt-1">Manually set</p>
              )}
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <FaArrowUp className="text-green-600 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(summary.expenses)}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <FaArrowDown className="text-red-600 text-xl" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Balance</p>
              <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(summary.balance)}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FaWallet className="text-blue-600 text-xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Budget Status */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
              <FaChartBar />
              <span>Budget Status</span>
            </h2>
            <Link
              to="/budgets"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              Manage Budgets
            </Link>
          </div>
          
          {Object.keys(budgetStatus).length === 0 ? (
            <p className="text-gray-500 text-center py-8">No budgets set for this month</p>
          ) : (
            <div className="space-y-4">
              {Object.entries(budgetStatus).map(([category, status]) => (
                <div key={category} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">{category}</span>
                    <span className={`text-sm font-medium ${
                      status.isOverBudget ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {formatCurrency(status.spent)} / {formatCurrency(status.budget)}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${
                        status.isOverBudget ? 'bg-red-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${Math.min(status.percentage, 100)}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>
                      {status.isOverBudget
                        ? `Over by ${formatCurrency(Math.abs(status.remaining))}`
                        : `${formatCurrency(status.remaining)} remaining`}
                    </span>
                    <span>{status.percentage.toFixed(1)}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recent Transactions</h2>
            <Link
              to="/transactions"
              className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
              View All
            </Link>
          </div>
          
          {recentTransactions.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No transactions this month</p>
          ) : (
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-md"
                >
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{transaction.description}</p>
                    <p className="text-sm text-gray-500">
                      {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                    </p>
                  </div>
                  <p
                    className={`font-bold ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatCurrency(transaction.amount)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Income Edit Modal */}
      {showIncomeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Set Monthly Income</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Month
                </label>
                <input
                  type="month"
                  value={selectedMonth}
                  disabled
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Income Amount (₹)
                </label>
                <input
                  type="number"
                  value={incomeAmount}
                  onChange={(e) => setIncomeAmount(e.target.value)}
                  placeholder="Enter income amount"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleSaveIncome}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setShowIncomeModal(false)
                    fetchMonthlyIncome()
                  }}
                  className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard



