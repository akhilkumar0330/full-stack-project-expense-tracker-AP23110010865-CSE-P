import axios from 'axios'

const API_URL = 'http://localhost:3001'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Transactions API
export const transactionsAPI = {
  getAll: () => api.get('/transactions'),
  getById: (id) => api.get(`/transactions/${id}`),
  create: (data) => api.post('/transactions', data),
  update: (id, data) => api.put(`/transactions/${id}`, data),
  delete: (id) => api.delete(`/transactions/${id}`),
}

// Budgets API
export const budgetsAPI = {
  getAll: () => api.get('/budgets'),
  getById: (id) => api.get(`/budgets/${id}`),
  create: (data) => api.post('/budgets', data),
  update: (id, data) => api.put(`/budgets/${id}`, data),
  delete: (id) => api.delete(`/budgets/${id}`),
}

// Monthly Income API
export const monthlyIncomeAPI = {
  getAll: () => api.get('/monthlyIncome'),
  getByMonth: (month) => api.get(`/monthlyIncome?month=${month}`),
  create: (data) => api.post('/monthlyIncome', data),
  update: (id, data) => api.put(`/monthlyIncome/${id}`, data),
  delete: (id) => api.delete(`/monthlyIncome/${id}`),
}

export default api



