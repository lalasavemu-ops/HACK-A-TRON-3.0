import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function DriverDashboard() {
  const navigate = useNavigate()
  const { isAuthenticated, loading: authLoading } = useAuth()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, authLoading, navigate])

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading...</div>
      </div>
    )
  }

  // Don't render if not authenticated (will redirect)
  if (!isAuthenticated) {
    return null
  }
  const [requests] = useState([
    {
      id: 1,
      type: 'Ride',
      pickup: 'Village A',
      drop: 'Village B',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'Delivery',
      pickup: 'Village C',
      drop: 'Village D',
      description: 'Small package',
      time: '1 hour ago'
    },
    {
      id: 3,
      type: 'Ride',
      pickup: 'Village E',
      drop: 'Village F',
      time: '30 minutes ago'
    }
  ])

  const handleAccept = (id) => {
    console.log('Accepting request:', id)
    alert(`Request ${id} accepted!`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Driver Dashboard
        </h1>
        
        <div className="space-y-4">
          {requests.map((request) => (
            <div 
              key={request.id} 
              className="bg-white p-6 rounded-xl shadow-lg"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex-grow">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      request.type === 'Ride' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {request.type}
                    </span>
                    <span className="text-sm text-gray-500">{request.time}</span>
                  </div>
                  <p className="text-lg font-medium text-gray-800 mb-1">
                    From: {request.pickup}
                  </p>
                  <p className="text-lg font-medium text-gray-800 mb-1">
                    To: {request.drop}
                  </p>
                  {request.description && (
                    <p className="text-gray-600 mt-2">
                      Description: {request.description}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => handleAccept(request.id)}
                  className="bg-green-600 text-white py-3 px-6 rounded-lg text-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200 whitespace-nowrap"
                >
                  Accept
                </button>
              </div>
            </div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <p className="text-xl text-gray-600">No available requests at the moment</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default DriverDashboard
