import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import BookRide from '../pages/BookRide'
import Delivery from '../pages/Delivery'
import DriverDashboard from '../pages/DriverDashboard'
import Profile from '../pages/Profile'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function AppRoutes() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/ride" element={<BookRide />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/dashboard" element={<DriverDashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default AppRoutes

