import { Link } from 'react-router-dom'
import { projects, getUserProgress } from '../data/projects'
import { useState, useEffect } from 'react'
import './ProjectSelection.css'

function ProjectSelection() {
  const [progress, setProgress] = useState(getUserProgress())
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    setProgress(getUserProgress())
  }, [])

  const isCompleted = (projectId) => {
    return progress.completedProjects.includes(projectId)
  }

  const filteredProjects = projects.filter(project => {
    if (filter === 'all') return true
    if (filter === 'completed') return isCompleted(project.id)
    if (filter === 'available') return !isCompleted(project.id)
    return true
  })

  return (
    <div className="project-selection">
      <div className="page-header">
        <h1 className="page-title">Biblical Woodworking Projects</h1>
        <p className="page-subtitle">
          Build with reverence, learn from Scripture, create with skill
        </p>
      </div>

      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Projects
        </button>
        <button
          className={`filter-tab ${filter === 'available' ? 'active' : ''}`}
          onClick={() => setFilter('available')}
        >
          Available
        </button>
        <button
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <Link
            key={project.id}
            to={`/project/${project.id}`}
            className={`project-card ${isCompleted(project.id) ? 'completed' : ''}`}
          >
            {isCompleted(project.id) && (
              <div className="completed-badge">✓ Completed</div>
            )}
            <div className="project-image">{project.image}</div>
            <div className="project-info">
              <h2 className="project-title">{project.title}</h2>
              <p className="project-description">{project.description}</p>
              <div className="project-meta">
                <span className={`difficulty-badge difficulty-${project.difficulty.toLowerCase()}`}>
                  {project.difficulty}
                </span>
                <span className="time-estimate">⏱ {project.estimatedTime}</span>
                <span className="wisdom-points">✨ {project.wisdomPoints} pts</span>
              </div>
              <div className="wood-types">
                {project.woodTypes.map((wood, idx) => (
                  <span key={idx} className="wood-tag">{wood}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="empty-state">
          <p>No projects found for this filter.</p>
        </div>
      )}
    </div>
  )
}

export default ProjectSelection
