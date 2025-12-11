import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { budgetsAPI, transactionsAPI } from '../services/api'
import { formatCurrency, getCurrentMonth, getCategoryTotals, getBudgetStatus } from '../utils/helpers'
import { FaPlus, FaEdit, FaTrash, FaFilter } from 'react-icons/fa'
import { toast } from 'react-toastify'

const Budgets = () => {
  const [budgets, setBudgets] = useState([])
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth())

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      const [budgetsRes, transactionsRes] = await Promise.all([
        budgetsAPI.getAll(),
        transactionsAPI.getAll(),
      ])
      setBudgets(budgetsRes.data)
      setTransactions(transactionsRes.data)
    } catch (error) {
      toast.error('Failed to load budgets')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      try {
        await budgetsAPI.delete(id)
        toast.success('Budget deleted successfully')
        fetchData()
      } catch (error) {
        toast.error('Failed to delete budget')
        console.error(error)
      }
    }
  }

  const monthBudgets = budgets.filter((b) => b.month === selectedMonth)
  const categoryTotals = getCategoryTotals(transactions, selectedMonth)
  const budgetStatus = getBudgetStatus(monthBudgets, categoryTotals)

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
        <h1 className="text-3xl font-bold text-gray-800">Budgets</h1>
        <Link
          to="/budgets/add"
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          <FaPlus />
          <span>Add Budget</span>
        </Link>
      </div>

      {/* Month Filter */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex items-center space-x-4">
          <FaFilter className="text-gray-600" />
          <div className="flex items-center space-x-2">
            <label className="text-gray-700 font-medium">Month:</label>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Budgets List */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {monthBudgets.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p className="text-lg">No budgets set for this month</p>
            <Link
              to="/budgets/add"
              className="text-blue-600 hover:text-blue-800 mt-2 inline-block"
            >
              Add your first budget
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Budget Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Spent
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Remaining
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {monthBudgets.map((budget) => {
                  const status = budgetStatus[budget.category] || {
                    budget: budget.amount,
                    spent: 0,
                    remaining: budget.amount,
                    percentage: 0,
                    isOverBudget: false,
                  }
                  return (
                    <tr key={budget.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {budget.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {formatCurrency(budget.amount)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <span className={status.isOverBudget ? 'text-red-600 font-bold' : ''}>
                          {formatCurrency(status.spent)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <span className={status.isOverBudget ? 'text-red-600 font-bold' : 'text-green-600'}>
                          {formatCurrency(status.remaining)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <div className="w-32 bg-gray-200 rounded-full h-2.5">
                            <div
                              className={`h-2.5 rounded-full ${
                                status.isOverBudget ? 'bg-red-500' : 'bg-blue-500'
                              }`}
                              style={{ width: `${Math.min(status.percentage, 100)}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500 w-12">
                            {status.percentage.toFixed(0)}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <Link
                            to={`/budgets/edit/${budget.id}`}
                            className="text-blue-600 hover:text-blue-900 p-2 hover:bg-blue-50 rounded"
                          >
                            <FaEdit />
                          </Link>
                          <button
                            onClick={() => handleDelete(budget.id)}
                            className="text-red-600 hover:text-red-900 p-2 hover:bg-red-50 rounded"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Budgets






