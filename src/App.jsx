import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom'
import ProjectSelection from './components/ProjectSelection'
import ProjectDetail from './components/ProjectDetail'
import CommunityGallery from './components/CommunityGallery'
import ProgressDashboard from './components/ProgressDashboard'
import ARVisualization from './components/ARVisualization'
import { getUserProgress } from './data/projects'
import './App.css'

function Navigation() {
  const location = useLocation()
  const navigate = useNavigate()
  const [progress] = useState(getUserProgress())

  const isActive = (path) => location.pathname === path

  return (
    <nav className="main-nav">
      <div className="nav-brand" onClick={() => navigate('/')}>
        <span className="brand-icon">🪵</span>
        <span className="brand-text">Biblical Woodworking</span>
      </div>
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
          Projects
        </Link>
        <Link to="/community" className={`nav-link ${isActive('/community') ? 'active' : ''}`}>
          Community
        </Link>
        <Link to="/progress" className={`nav-link ${isActive('/progress') ? 'active' : ''}`}>
          <span>Progress</span>
          {progress.wisdomPoints > 0 && (
            <span className="points-badge">{progress.wisdomPoints}</span>
          )}
        </Link>
      </div>
    </nav>
  )
}

function App() {
  // Get base URL from Vite (handles GitHub Pages subpath automatically)
  const basename = import.meta.env.BASE_URL

  return (
    <Router basename={basename}>
      <div className="app">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<ProjectSelection />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
            <Route path="/project/:id/ar" element={<ARVisualization />} />
            <Route path="/community" element={<CommunityGallery />} />
            <Route path="/progress" element={<ProgressDashboard />} />
          </Routes>
        </main>
        <footer className="app-footer">
          <p>Built with reverence for the craft and the Word</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
