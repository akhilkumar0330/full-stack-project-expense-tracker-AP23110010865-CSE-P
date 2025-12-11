import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns'

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount)
}

export const formatDate = (dateString) => {
  return format(parseISO(dateString), 'MMM dd, yyyy')
}

export const getCurrentMonth = () => {
  return format(new Date(), 'yyyy-MM')
}

export const getMonthStart = (monthString) => {
  return startOfMonth(parseISO(`${monthString}-01`))
}

export const getMonthEnd = (monthString) => {
  return endOfMonth(parseISO(`${monthString}-01`))
}

export const isInMonth = (dateString, monthString) => {
  const date = parseISO(dateString)
  const start = getMonthStart(monthString)
  const end = getMonthEnd(monthString)
  return isWithinInterval(date, { start, end })
}

export const calculateMonthlySummary = (transactions, month, manualIncome = null) => {
  const monthTransactions = transactions.filter((t) => isInMonth(t.date, month))
  
  // Use manual income if set, otherwise calculate from transactions
  const income = manualIncome !== null ? manualIncome : monthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const expenses = monthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)
  
  return {
    income,
    expenses,
    balance: income - expenses,
    transactionCount: monthTransactions.length,
  }
}

export const getCategoryTotals = (transactions, month) => {
  const monthTransactions = transactions.filter((t) => isInMonth(t.date, month))
  
  const categoryTotals = {}
  monthTransactions.forEach((transaction) => {
    if (transaction.type === 'expense') {
      categoryTotals[transaction.category] =
        (categoryTotals[transaction.category] || 0) + transaction.amount
    }
  })
  
  return categoryTotals
}

export const getBudgetStatus = (budgets, categoryTotals) => {
  const status = {}
  budgets.forEach((budget) => {
    const spent = categoryTotals[budget.category] || 0
    const remaining = budget.amount - spent
    const percentage = (spent / budget.amount) * 100
    
    status[budget.category] = {
      budget: budget.amount,
      spent,
      remaining,
      percentage: Math.min(percentage, 100),
      isOverBudget: spent > budget.amount,
    }
  })
  
  return status
}

