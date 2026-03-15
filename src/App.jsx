import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import CursorTracker from './components/CursorTracker'
import FloatingAction from './components/FloatingAction'
import GridBackground from './components/GridBackground'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import WorksPage from './pages/WorksPage'
import PricingPage from './pages/PricingPage'
import ContactPage from './pages/ContactPage'

import DeveloperPage from './pages/DeveloperPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black relative">
        <GridBackground />
        <CursorTracker />
        <div className="relative z-10">
          <Navbar />
          <FloatingAction />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/works" element={<WorksPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/developer" element={<DeveloperPage />} />
          </Routes>
          <Footer />
        </div>
      </div>
    </Router>
  )
}

export default App
