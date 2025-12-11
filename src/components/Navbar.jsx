import { Link, useLocation } from 'react-router-dom'
import { FaWallet, FaHome, FaList, FaPiggyBank } from 'react-icons/fa'

const Navbar = () => {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-blue-600">
            <FaWallet />
            <span>Expense Tracker</span>
          </Link>
          
          <div className="flex space-x-4">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-4 py-2 rounded-md transition-colors ${
                isActive('/')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <FaHome />
              <span>Dashboard</span>
            </Link>
            
            <Link
              to="/transactions"
              className={`flex items-center space-x-1 px-4 py-2 rounded-md transition-colors ${
                isActive('/transactions')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <FaList />
              <span>Transactions</span>
            </Link>
            
            <Link
              to="/budgets"
              className={`flex items-center space-x-1 px-4 py-2 rounded-md transition-colors ${
                isActive('/budgets')
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <FaPiggyBank />
              <span>Budgets</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar






