import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { isAuthenticated, user } = useAuth()

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold">
            VillageRide
          </Link>
          <div className="flex items-center gap-4">
            <Link 
              to="/" 
              className="px-4 py-2 hover:bg-green-700 rounded-lg transition"
            >
              Home
            </Link>
            {!isAuthenticated ? (
              <>
                <Link 
                  to="/login" 
                  className="px-4 py-2 hover:bg-green-700 rounded-lg transition"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="px-4 py-2 hover:bg-green-700 rounded-lg transition"
                >
                  Register
                </Link>
              </>
            ) : (
              <Link 
                to="/profile" 
                className="flex items-center gap-2 px-4 py-2 hover:bg-green-700 rounded-lg transition"
                title={user?.displayName || user?.email || 'Profile'}
              >
                <svg 
                  className="w-6 h-6" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                  />
                </svg>
                <span className="hidden md:inline">
                  {user?.displayName || 'Profile'}
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
