import { useParams, Link, useNavigate } from 'react-router-dom'
import { projects, getUserProgress, saveUserProgress, calculateMaterials } from '../data/projects'
import { useState, useEffect } from 'react'
import './ProjectDetail.css'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === parseInt(id))
  const [currentStep, setCurrentStep] = useState(0)
  const [showCalculator, setShowCalculator] = useState(false)
  const [scale, setScale] = useState(1)
  const [showScripture, setShowScripture] = useState(true)
  const [progress, setProgress] = useState(getUserProgress())
  const [materials, setMaterials] = useState(project?.materials || [])

  useEffect(() => {
    if (project) {
      setMaterials(calculateMaterials(project.materials, scale))
    }
  }, [scale, project])

  if (!project) {
    return (
      <div className="error-state">
        <h2>Project not found</h2>
        <Link to="/">Return to Projects</Link>
      </div>
    )
  }

  const handleCompleteStep = () => {
    // In a real app, this would track step completion
    if (currentStep < project.steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleCompleteProject = () => {
    const newProgress = {
      ...progress,
      wisdomPoints: progress.wisdomPoints + project.wisdomPoints,
      completedProjects: [...new Set([...progress.completedProjects, project.id])],
      level: Math.floor((progress.wisdomPoints + project.wisdomPoints) / 500) + 1
    }
    setProgress(newProgress)
    saveUserProgress(newProgress)
    alert(`Congratulations! You earned ${project.wisdomPoints} wisdom points!`)
    navigate('/progress')
  }

  const isCompleted = progress.completedProjects.includes(project.id)

  return (
    <div className="project-detail">
      <Link to="/" className="back-link">← Back to Projects</Link>

      <div className="project-header">
        <div className="project-header-image">{project.image}</div>
        <div className="project-header-info">
          <h1>{project.title}</h1>
          <p className="project-subtitle">{project.description}</p>
          <div className="project-header-meta">
            <span className={`difficulty-badge difficulty-${project.difficulty.toLowerCase()}`}>
              {project.difficulty}
            </span>
            <span>⏱ {project.estimatedTime}</span>
            <span>✨ {project.wisdomPoints} wisdom points</span>
            {isCompleted && <span className="completed-indicator">✓ Completed</span>}
          </div>
        </div>
      </div>

      <div className="detail-tabs">
        <button
          className={`detail-tab ${showScripture ? 'active' : ''}`}
          onClick={() => setShowScripture(true)}
        >
          📖 Scripture & Context
        </button>
        <button
          className={`detail-tab ${!showScripture ? 'active' : ''}`}
          onClick={() => setShowScripture(false)}
        >
          🔨 Build Instructions
        </button>
      </div>

      {showScripture ? (
        <div className="scripture-panel">
          <div className="scripture-card">
            <h2>Scripture Reference</h2>
            <div className="scripture-reference">{project.scripture.reference}</div>
            <div className="scripture-text">"{project.scripture.text}"</div>
            <div className="scripture-context">
              <h3>Historical Context</h3>
              <p>{project.scripture.context}</p>
            </div>
          </div>

          <div className="techniques-section">
            <div className="techniques-card">
              <h3>Ancient Techniques</h3>
              <ul>
                {project.ancientTechniques.map((tech, idx) => (
                  <li key={idx}>{tech}</li>
                ))}
              </ul>
            </div>
            <div className="techniques-card">
              <h3>Modern Adaptations</h3>
              <ul>
                {project.modernAdaptations.map((adapt, idx) => (
                  <li key={idx}>{adapt}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ar-button-container">
            <Link to={`/project/${project.id}/ar`} className="ar-button">
              🥽 View in AR
            </Link>
          </div>
        </div>
      ) : (
        <div className="build-instructions">
          <div className="materials-section">
            <div className="materials-header">
              <h2>Materials Calculator</h2>
              <button
                className="toggle-calculator"
                onClick={() => setShowCalculator(!showCalculator)}
              >
                {showCalculator ? 'Hide' : 'Show'} Calculator
              </button>
            </div>

            {showCalculator && (
              <div className="calculator-controls">
                <label>
                  Scale Factor:
                  <input
                    type="number"
                    min="0.1"
                    max="3"
                    step="0.1"
                    value={scale}
                    onChange={(e) => setScale(parseFloat(e.target.value) || 1)}
                    className="scale-input"
                  />
                </label>
                <span className="scale-note">Adjust to scale project up or down</span>
              </div>
            )}

            <div className="materials-list">
              <h3>Required Materials</h3>
              <table className="materials-table">
                <thead>
                  <tr>
                    <th>Material</th>
                    <th>Quantity</th>
                    <th>Unit</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((material, idx) => (
                    <tr key={idx}>
                      <td>{material.name}</td>
                      <td className="quantity-cell">
                        {material.adjustedQuantity || material.quantity}
                      </td>
                      <td>{material.unit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="steps-section">
            <h2>Build Steps</h2>
            <div className="steps-container">
              {project.steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`step-card ${idx === currentStep ? 'active' : ''} ${
                    idx < currentStep ? 'completed' : ''
                  }`}
                >
                  <div className="step-header">
                    <div className="step-number">{step.step}</div>
                    <div className="step-info">
                      <h3>{step.title}</h3>
                      <span className="step-duration">⏱ {step.duration}</span>
                    </div>
                  </div>
                  <p className="step-description">{step.description}</p>
                  <div className="safety-alerts">
                    <strong>⚠️ Safety Notes:</strong>
                    <ul>
                      {step.safetyNotes.map((note, noteIdx) => (
                        <li key={noteIdx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                  {idx === currentStep && (
                    <button
                      className="step-action-button"
                      onClick={handleCompleteStep}
                    >
                      Mark Step Complete →
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {!isCompleted && (
            <div className="complete-project-section">
              <button className="complete-project-button" onClick={handleCompleteProject}>
                ✓ Complete Project
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ProjectDetail
