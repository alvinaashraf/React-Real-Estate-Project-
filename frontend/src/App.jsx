
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/shared/landingPage.jsx'
import Properties from './pages/shared/properties.jsx'
import PropertyDetails from './pages/shared/propertyDetails.jsx'
import Register from './pages/auth/Register.jsx'
import VerifyEmail from './pages/auth/VerifyEmail.jsx'
import Login from './pages/auth/Login.jsx'
import ForgotPassword from './pages/auth/ForgotPassword.jsx'
import ResetPassword from './pages/auth/ResetPassword.jsx'
import Profile from './pages/shared/Profile.jsx'
import AdminLayout from './components/adminLayout.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'

const App = () => {
  return (
    <div>
      <Routes>
     
     
         <Route path='/profile' element={<Profile/>} />
        <Route path='/reset-password/:token' element={<ResetPassword/>} />
        <Route path='/forgot-password' element={<ForgotPassword /> } />
       <Route path="/login" element={<Login />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/register" element={<Register />} />
        <Route path="/" element={<LandingPage />} />
        <Route path="/properties" element={<Properties />} />
          <Route path="/property/:id"  element={<PropertyDetails />} />


   <Route element={<AdminLayout /> }>
   <Route path='/admin-dashboard' element={<AdminDashboard /> } />
    </Route> 


      </Routes>
    </div>
  )
}

export default App
