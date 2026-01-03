// Geocoding utility using Nominatim (OpenStreetMap)

// Get coordinates from address using Nominatim
export const geocodeAddress = async (address) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`,
      {
        headers: {
          'User-Agent': 'VillageRide App'
        }
      }
    )
    
    const data = await response.json()
    
    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lon: parseFloat(data[0].lon),
        displayName: data[0].display_name
      }
    }
    
    return null
  } catch (error) {
    console.error('Geocoding error:', error)
    return null
  }
}

// Calculate distance between two coordinates using Haversine formula (in kilometers)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371 // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  const distance = R * c
  return distance
}

// Calculate fare based on distance (₹10 per km, minimum ₹50)
export const calculateFare = (distance) => {
  const ratePerKm = 10 // ₹10 per kilometer
  const minimumFare = 50 // Minimum fare ₹50
  const fare = Math.max(distance * ratePerKm, minimumFare)
  return Math.round(fare)
}

// Get current location using browser geolocation API
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'))
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        
        // Reverse geocode to get address
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
              headers: {
                'User-Agent': 'VillageRide App'
              }
            }
          )
          
          const data = await response.json()
          const address = data.display_name || `${latitude}, ${longitude}`
          
          resolve({
            lat: latitude,
            lon: longitude,
            address: address
          })
        } catch (error) {
          // If reverse geocoding fails, return coordinates
          resolve({
            lat: latitude,
            lon: longitude,
            address: `${latitude}, ${longitude}`
          })
        }
      },
      (error) => {
        reject(error)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    )
  })
}

