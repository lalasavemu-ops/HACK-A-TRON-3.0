import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { logout } from '../firebase/auth'
import { useAuth } from '../context/AuthContext'

function Profile() {
  const navigate = useNavigate()
  const { user, loading, isAuthenticated } = useAuth()

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/login')
    }
  }, [loading, isAuthenticated, navigate])

  const handleLogout = async () => {
    const result = await logout()
    if (result.success) {
      navigate('/login')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Profile
        </h1>
        
        <div className="bg-white p-8 rounded-xl shadow-xl">
          <div className="space-y-6">
            <div className="flex justify-center mb-6">
              {user.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="Profile" 
                  className="w-24 h-24 rounded-full border-4 border-green-500"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center text-white text-4xl font-bold">
                  {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Name
              </label>
              <div className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-lg bg-gray-50">
                {user.displayName || 'Not set'}
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-lg bg-gray-50">
                {user.email || 'Not set'}
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium text-gray-700 mb-2">
                User ID
              </label>
              <div className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-lg bg-gray-50 text-sm break-all">
                {user.uid || 'Not set'}
              </div>
            </div>

            {user.phoneNumber && (
              <div>
                <label className="block text-lg font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-lg bg-gray-50">
                  {user.phoneNumber}
                </div>
              </div>
            )}

            <button
              onClick={handleLogout}
              className="w-full bg-red-600 text-white py-4 px-4 rounded-lg text-lg font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

