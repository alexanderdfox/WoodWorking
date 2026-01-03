import { useParams, Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { useState, useEffect, useRef } from 'react'
import ARScene from './ARScene'
import './ARVisualization.css'

function ARVisualization() {
  const { id } = useParams()
  const project = projects.find(p => p.id === parseInt(id))
  const [arMode, setArMode] = useState(false)
  const [scale, setScale] = useState(1)
  const [cameraAllowed, setCameraAllowed] = useState(false)
  const [arSupported, setArSupported] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    // Check for AR support
    const checkARSupport = async () => {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        setArSupported(true)
      }
      
      // Check for WebXR support
      if (navigator.xr) {
        try {
          const supported = await navigator.xr.isSessionSupported('immersive-ar')
          if (supported) {
            setArSupported(true)
          }
        } catch (e) {
          // WebXR not available
        }
      }
    }

    checkARSupport()
  }, [])

  const requestCameraAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      setCameraAllowed(true)
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setArMode(true)
    } catch (error) {
      console.error('Camera access denied:', error)
      alert('Camera access is required for AR. Please allow camera permissions and try again.')
    }
  }

  const stopAR = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks()
      tracks.forEach(track => track.stop())
      videoRef.current.srcObject = null
    }
    setArMode(false)
    setCameraAllowed(false)
  }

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
          Visualize your completed project in augmented reality
        </p>
      </div>

      <div className="ar-container">
        <div className="ar-canvas">
          {!arMode ? (
            <div className="ar-placeholder">
              <div className="placeholder-content">
                <div className="ar-icon">🥽</div>
                <h2>AR Preview Mode</h2>
                {!arSupported && (
                  <div className="ar-warning">
                    <p>⚠️ AR requires a device with camera access (mobile device recommended)</p>
                  </div>
                )}
                <p>
                  Use marker-based AR to visualize your project in real-world space.
                  Print the Hiro marker or use it on another device.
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
                    <span>3D model visualization</span>
                  </div>
                  <div className="ar-feature">
                    <span className="feature-icon">🔍</span>
                    <span>Marker-based AR</span>
                  </div>
                </div>
                <div className="model-preview">
                  <div className="preview-model">{project.image}</div>
                  <p className="preview-label">3D Model Preview</p>
                </div>
                <div className="marker-info">
                  <h3>📋 Using AR Marker</h3>
                  <p>Print or display the Hiro AR marker on another device/screen</p>
                  <a 
                    href="https://jeromeetienne.github.io/AR.js/data/images/HIRO.jpg" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="marker-link"
                  >
                    Download/View Hiro Marker →
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="ar-active">
              <div className="ar-scene-container">
                <ARScene project={project} scale={scale} />
              </div>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                style={{ display: 'none' }}
              />
            </div>
          )}
        </div>

        <div className="ar-controls">
          <div className="control-section">
            <h3>AR Controls</h3>
            {!arMode ? (
              <button
                className="ar-toggle-button"
                onClick={requestCameraAccess}
                disabled={!arSupported}
              >
                ▶️ Start AR Mode
              </button>
            ) : (
              <>
                <button
                  className="ar-toggle-button active"
                  onClick={stopAR}
                >
                  🛑 Stop AR Mode
                </button>
                <div className="ar-controls-detail">
                  <div className="scale-control">
                    <label>Scale: {scale.toFixed(1)}x</label>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={scale}
                      onChange={(e) => setScale(parseFloat(e.target.value))}
                      className="scale-slider"
                    />
                  </div>
                  <button className="control-btn" onClick={() => setScale(1)}>
                    🔄 Reset Scale
                  </button>
                </div>
              </>
            )}
            {!arSupported && (
              <p className="ar-notice">
                AR requires camera access. Please use a device with a camera and grant permissions.
              </p>
            )}
          </div>

          <div className="control-section">
            <h3>Model Information</h3>
            <div className="model-info-card">
              <p><strong>Project:</strong> {project.title}</p>
              <p><strong>Materials:</strong> {project.woodTypes.join(', ')}</p>
              <p><strong>Difficulty:</strong> {project.difficulty}</p>
              <p><strong>Scale:</strong> {scale.toFixed(1)}x</p>
            </div>
          </div>

          <div className="scripture-note">
            <h4>📖 Scripture Reminder</h4>
            <p className="scripture-ref">{project.scripture.reference}</p>
            <p className="scripture-preview">{project.scripture.text.substring(0, 100)}...</p>
          </div>

          <div className="ar-instructions-card">
            <h4>📱 How to Use</h4>
            <ol>
              <li>Click "Start AR Mode" and allow camera access</li>
              <li>Print or display the Hiro marker on another device</li>
              <li>Point your camera at the marker</li>
              <li>The 3D model will appear on the marker</li>
              <li>Adjust scale using the slider</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="ar-note">
        <p>
          <strong>Note:</strong> This AR feature uses marker-based tracking (AR.js). 
          For best results, use a mobile device with good lighting. 
          The Hiro marker pattern is required for tracking.
        </p>
      </div>
    </div>
  )
}

export default ARVisualization