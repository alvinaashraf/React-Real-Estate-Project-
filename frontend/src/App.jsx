
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/shared/landingPage.jsx'
import Properties from './pages/shared/properties.jsx'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/properties" element={<Properties />} />
      </Routes>
    </div>
  )
}

export default App
