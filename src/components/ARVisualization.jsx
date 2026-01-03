import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { useState } from 'react'
import './ARVisualization.css'

function ARVisualization() {
  const { id } = useParams()
  const project = projects.find(p => p.id === parseInt(id))
  const [arMode, setArMode] = useState(false)
  const [environment, setEnvironment] = useState('home')

  if (!project) {
    return (
      <div className="error-state">
        <h2>Project not found</h2>
        <Link to="/">Return to Projects</Link>
      </div>
    )
  }

  const environments = [
    { id: 'home', name: 'Modern Home', icon: '🏠' },
    { id: 'temple', name: 'Temple Setting', icon: '⛪' },
    { id: 'workshop', name: 'Workshop', icon: '🔨' },
    { id: 'garden', name: 'Garden', icon: '🌿' }
  ]

  return (
    <div className="ar-visualization">
      <Link to={`/project/${project.id}`} className="back-link">← Back to Project</Link>

      <div className="ar-header">
        <h1>AR Visualization: {project.title}</h1>
        <p className="ar-subtitle">
          Visualize your completed project in different settings
        </p>
      </div>

      <div className="ar-container">
        <div className="ar-canvas">
          {!arMode ? (
            <div className="ar-placeholder">
              <div className="placeholder-content">
                <div className="ar-icon">🥽</div>
                <h2>AR Preview Mode</h2>
                <p>
                  In a full implementation, this would use device cameras and AR frameworks
                  (ARKit for iOS, ARCore for Android) to place the 3D model of your project
                  in real-world space.
                </p>
                <div className="ar-features">
                  <div className="ar-feature">
                    <span className="feature-icon">📱</span>
                    <span>Camera-based tracking</span>
                  </div>
                  <div className="ar-feature">
                    <span className="feature-icon">📐</span>
                    <span>Real-world scale</span>
                  </div>
                  <div className="ar-feature">
                    <span className="feature-icon">🎨</span>
                    <span>Material visualization</span>
                  </div>
                  <div className="ar-feature">
                    <span className="feature-icon">🌍</span>
                    <span>Environment integration</span>
                  </div>
                </div>
                <div className="model-preview">
                  <div className="preview-model">{project.image}</div>
                  <p className="preview-label">3D Model Preview</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="ar-active">
              <div className="ar-camera-view">
                <div className="camera-overlay">
                  <div className="ar-instructions">
                    <p>🔴 Point your camera at a flat surface</p>
                    <p>Tap to place the model</p>
                  </div>
                </div>
                <div className="ar-model-placed">
                  <div className="placed-model">{project.image}</div>
                  <div className="model-info-overlay">
                    <h3>{project.title}</h3>
                    <p>Scale: 1:1</p>
                    <p>Material: {project.woodTypes.join(', ')}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="ar-controls">
          <div className="control-section">
            <h3>Environment</h3>
            <div className="environment-selector">
              {environments.map(env => (
                <button
                  key={env.id}
                  className={`env-button ${environment === env.id ? 'active' : ''}`}
                  onClick={() => setEnvironment(env.id)}
                >
                  <span className="env-icon">{env.icon}</span>
                  <span className="env-name">{env.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="control-section">
            <h3>AR Controls</h3>
            <button
              className={`ar-toggle-button ${arMode ? 'active' : ''}`}
              onClick={() => setArMode(!arMode)}
            >
              {arMode ? '🛑 Exit AR Mode' : '▶️ Start AR Mode'}
            </button>
            {arMode && (
              <div className="ar-controls-detail">
                <button className="control-btn">📏 Adjust Scale</button>
                <button className="control-btn">🔄 Rotate Model</button>
                <button className="control-btn">💾 Save View</button>
              </div>
            )}
          </div>

          <div className="control-section">
            <h3>Model Information</h3>
            <div className="model-info-card">
              <p><strong>Dimensions:</strong> Customizable scale</p>
              <p><strong>Materials:</strong> {project.woodTypes.join(', ')}</p>
              <p><strong>Difficulty:</strong> {project.difficulty}</p>
              <p><strong>Estimated Build Time:</strong> {project.estimatedTime}</p>
            </div>
          </div>

          <div className="scripture-note">
            <h4>📖 Scripture Reminder</h4>
            <p className="scripture-ref">{project.scripture.reference}</p>
            <p className="scripture-preview">{project.scripture.text.substring(0, 100)}...</p>
          </div>
        </div>
      </div>

      <div className="ar-note">
        <p>
          <strong>Note:</strong> This is a prototype interface. A full implementation would integrate
          with ARKit (iOS) or ARCore (Android) for real augmented reality functionality, requiring
          camera permissions and 3D model rendering in real-time.
        </p>
      </div>
    </div>
  )
}

export default ARVisualization
