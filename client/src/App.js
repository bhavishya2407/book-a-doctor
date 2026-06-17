import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import PrivateRoute from './components/PrivateRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import DoctorList from './pages/DoctorList'
import BookAppointment from './pages/BookAppointment'
import PatientDashboard from './pages/PatientDashboard'
import DoctorDashboard from './pages/DoctorDashboard'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/login"        element={<Login />} />
        <Route path="/register"     element={<Register />} />
        <Route path="/doctors"      element={<PrivateRoute><DoctorList /></PrivateRoute>} />
        <Route path="/book/:id"     element={<PrivateRoute><BookAppointment /></PrivateRoute>} />
        <Route path="/dashboard"    element={<PrivateRoute><PatientDashboard /></PrivateRoute>} />
        <Route path="/doctor-panel" element={<PrivateRoute><DoctorDashboard /></PrivateRoute>} />
        <Route path="/admin"        element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App