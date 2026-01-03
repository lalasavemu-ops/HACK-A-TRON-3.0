import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { geocodeAddress, calculateDistance, calculateFare, getCurrentLocation } from '../utils/geocoding'
import { useAuth } from '../context/AuthContext'

function BookRide() {
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropLocation: ''
  })
  const [distance, setDistance] = useState(null)
  const [fare, setFare] = useState(null)
  const [loading, setLoading] = useState(false)
  const [locationLoading, setLocationLoading] = useState(false)
  const [error, setError] = useState('')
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
    // Reset distance and fare when locations change
    setDistance(null)
    setFare(null)
  }

  // Calculate distance and fare when both locations are available
  useEffect(() => {
    const calculateRoute = async () => {
      if (formData.pickupLocation && formData.dropLocation) {
        setLoading(true)
        setError('')
        
        try {
          const pickupCoords = await geocodeAddress(formData.pickupLocation)
          const dropCoords = await geocodeAddress(formData.dropLocation)
          
          if (!pickupCoords) {
            setError('Could not find pickup location. Please enter a valid address.')
            setLoading(false)
            return
          }
          
          if (!dropCoords) {
            setError('Could not find drop location. Please enter a valid address.')
            setLoading(false)
            return
          }
          
          const calculatedDistance = calculateDistance(
            pickupCoords.lat,
            pickupCoords.lon,
            dropCoords.lat,
            dropCoords.lon
          )
          
          const calculatedFare = calculateFare(calculatedDistance)
          
          setDistance(calculatedDistance)
          setFare(calculatedFare)
        } catch (err) {
          setError('Error calculating route. Please try again.')
          console.error(err)
        } finally {
          setLoading(false)
        }
      }
    }

    // Debounce the calculation
    const timeoutId = setTimeout(calculateRoute, 1000)
    return () => clearTimeout(timeoutId)
  }, [formData.pickupLocation, formData.dropLocation])

  const handleCurrentLocation = async (field) => {
    setLocationLoading(true)
    setError('')
    
    try {
      const location = await getCurrentLocation()
      setFormData({
        ...formData,
        [field]: location.address
      })
    } catch (err) {
      setError('Could not get your current location. Please enable location permissions.')
      console.error(err)
    } finally {
      setLocationLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!distance || !fare) {
      setError('Please wait for the route to be calculated.')
      return
    }
    
    const bookingData = {
      ...formData,
      distance: distance.toFixed(2),
      fare: fare
    }
    
    console.log('Ride booking:', bookingData)
    alert(`Ride booked successfully! Estimated fare: ₹${fare}`)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Book a Ride
        </h1>
        
        <div className="bg-white p-8 rounded-xl shadow-xl">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="pickupLocation" 
                className="block text-lg font-medium text-gray-700 mb-2"
              >
                Pickup Location
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="pickupLocation"
                  name="pickupLocation"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  required
                  className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  placeholder="Enter pickup location"
                />
                <button
                  type="button"
                  onClick={() => handleCurrentLocation('pickupLocation')}
                  disabled={locationLoading}
                  className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Use current location"
                >
                  {locationLoading ? (
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <div>
              <label 
                htmlFor="dropLocation" 
                className="block text-lg font-medium text-gray-700 mb-2"
              >
                Drop Location
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="dropLocation"
                  name="dropLocation"
                  value={formData.dropLocation}
                  onChange={handleChange}
                  required
                  className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                  placeholder="Enter drop location"
                />
                <button
                  type="button"
                  onClick={() => handleCurrentLocation('dropLocation')}
                  disabled={locationLoading}
                  className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Use current location"
                >
                  {locationLoading ? (
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Distance and Fare Display */}
            {(loading || distance !== null) && (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-6 shadow-lg">
                {loading ? (
                  <div className="flex items-center justify-center gap-3 text-green-700">
                    <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-lg font-medium">Calculating route and fare...</span>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Distance Display */}
                    <div className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm">
                      <div className="bg-green-100 p-3 rounded-full">
                        <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 font-medium">Total Distance</p>
                        <p className="text-2xl font-bold text-gray-800">{distance?.toFixed(2)} km</p>
                      </div>
                    </div>
                    
                    {/* Fare Breakdown */}
                    <div className="bg-white rounded-lg p-4 shadow-sm border-l-4 border-green-500">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p className="text-lg font-semibold text-gray-800">Estimated Fare</p>
                        </div>
                        <p className="text-3xl font-bold text-green-600">₹{fare}</p>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <div className="flex justify-between text-sm text-gray-600">
                          <span>Rate: ₹10 per km</span>
                          <span>{distance?.toFixed(2)} km × ₹10</span>
                        </div>
                        {fare === 50 && (
                          <p className="text-xs text-gray-500 mt-1">* Minimum fare: ₹50</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !fare}
              className="w-full bg-green-600 text-white py-4 px-4 rounded-lg text-lg font-semibold hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Calculating...' : 'Book Ride'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookRide
