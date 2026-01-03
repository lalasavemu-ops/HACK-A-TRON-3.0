import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
      <div className="flex-grow flex items-center justify-center px-4 py-12">
        <div className="text-center max-w-2xl w-full">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            VillageRide
          </h1>
          <p className="text-xl text-gray-600 mb-12">
            Your trusted partner for rides and deliveries in the village
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-lg mx-auto">
            <Link
              to="/ride"
              className="bg-green-600 text-white py-6 px-8 rounded-xl text-xl font-semibold shadow-lg hover:bg-green-700 transition transform hover:scale-105"
            >
              Book a Ride
            </Link>
            
            <Link
              to="/delivery"
              className="bg-blue-600 text-white py-6 px-8 rounded-xl text-xl font-semibold shadow-lg hover:bg-blue-700 transition transform hover:scale-105"
            >
              Send a Parcel
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
