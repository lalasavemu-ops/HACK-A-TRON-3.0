import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { geocodeAddress, calculateDistance, calculateFare, getCurrentLocation } from '../utils/geocoding'
import { useAuth } from '../context/AuthContext'

function Delivery() {
  const [formData, setFormData] = useState({
    pickupVillage: '',
    dropVillage: '',
    parcelDescription: ''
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
      if (formData.pickupVillage && formData.dropVillage) {
        setLoading(true)
        setError('')
        
        try {
          const pickupCoords = await geocodeAddress(formData.pickupVillage)
          const dropCoords = await geocodeAddress(formData.dropVillage)
          
          if (!pickupCoords) {
            setError('Could not find pickup village. Please enter a valid address.')
            setLoading(false)
            return
          }
          
          if (!dropCoords) {
            setError('Could not find drop village. Please enter a valid address.')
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
  }, [formData.pickupVillage, formData.dropVillage])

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
    
    const deliveryData = {
      ...formData,
      distance: distance.toFixed(2),
      fare: fare
    }
    
    console.log('Delivery request:', deliveryData)
    alert(`Delivery request submitted successfully! Estimated fare: ₹${fare}`)
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Send a Parcel
        </h1>
        
        <div className="bg-white p-8 rounded-xl shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="pickupVillage" 
                className="block text-lg font-medium text-gray-700 mb-2"
              >
                Pickup Village
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="pickupVillage"
                  name="pickupVillage"
                  value={formData.pickupVillage}
                  onChange={handleChange}
                  required
                  className="flex-1 px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  placeholder="Enter pickup village"
                />
                <button
                  type="button"
                  onClick={() => handleCurrentLocation('pickupVillage')}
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
                htmlFor="dropVillage" 
                className="block text-lg font-medium text-gray-700 mb-2"
              >
                Drop Village
              </label>
              <input
                type="text"
                id="dropVillage"
                name="dropVillage"
                value={formData.dropVillage}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Enter drop village"
              />
            </div>

            <div>
              <label 
                htmlFor="parcelDescription" 
                className="block text-lg font-medium text-gray-700 mb-2"
              >
                Parcel Description
              </label>
              <textarea
                id="parcelDescription"
                name="parcelDescription"
                value={formData.parcelDescription}
                onChange={handleChange}
                required
                rows="4"
                className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                placeholder="Describe your parcel"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 px-4 rounded-lg text-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
            >
              Request Delivery
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Delivery
