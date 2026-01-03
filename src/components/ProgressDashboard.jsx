import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { projects, getUserProgress } from '../data/projects'
import './ProgressDashboard.css'

const ancientSecrets = [
  {
    id: 1,
    name: "The Art of Mortise & Tenon",
    description: "Master the foundational joinery technique used in Solomon's Temple",
    pointsRequired: 100,
    unlocked: false
  },
  {
    id: 2,
    name: "Sacred Proportions",
    description: "Learn the cubit system and biblical measurement ratios",
    pointsRequired: 200,
    unlocked: false
  },
  {
    id: 3,
    name: "Pitch Sealing Technique",
    description: "Ancient waterproofing methods used on Noah's Ark",
    pointsRequired: 150,
    unlocked: false
  },
  {
    id: 4,
    name: "Olive Wood Mastery",
    description: "Techniques for working with this prized biblical wood",
    pointsRequired: 175,
    unlocked: false
  },
  {
    id: 5,
    name: "Temple Carving Patterns",
    description: "Decorative motifs from Solomon's Temple designs",
    pointsRequired: 300,
    unlocked: false
  },
  {
    id: 6,
    name: "The Carpenter's Wisdom",
    description: "Advanced techniques from the master craftsmen of old",
    pointsRequired: 500,
    unlocked: false
  }
]

function ProgressDashboard() {
  const [progress, setProgress] = useState(getUserProgress())

  useEffect(() => {
    setProgress(getUserProgress())
  }, [])

  const completedProjects = projects.filter(p => progress.completedProjects.includes(p.id))
  const pointsToNextLevel = progress.level * 500 - progress.wisdomPoints
  const progressToNextLevel = ((progress.wisdomPoints % 500) / 500) * 100

  const unlockedSecrets = ancientSecrets.filter(secret => 
    progress.wisdomPoints >= secret.pointsRequired
  )
  const availableSecrets = ancientSecrets.filter(secret => 
    progress.wisdomPoints < secret.pointsRequired
  )

  const nextSecret = availableSecrets.sort((a, b) => a.pointsRequired - b.pointsRequired)[0]

  return (
    <div className="progress-dashboard">
      <div className="page-header">
        <h1 className="page-title">Your Progress</h1>
        <p className="page-subtitle">Track your journey in biblical woodworking</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">✨</div>
          <div className="stat-content">
            <div className="stat-value">{progress.wisdomPoints}</div>
            <div className="stat-label">Wisdom Points</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">Level {progress.level}</div>
            <div className="stat-label">Current Level</div>
            <div className="level-progress">
              <div className="level-progress-bar">
                <div 
                  className="level-progress-fill"
                  style={{ width: `${progressToNextLevel}%` }}
                ></div>
              </div>
              <div className="level-progress-text">
                {pointsToNextLevel} points to Level {progress.level + 1}
              </div>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <div className="stat-value">{completedProjects.length}</div>
            <div className="stat-label">Projects Completed</div>
            <div className="stat-sublabel">of {projects.length} total</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🔓</div>
          <div className="stat-content">
            <div className="stat-value">{unlockedSecrets.length}</div>
            <div className="stat-label">Secrets Unlocked</div>
            <div className="stat-sublabel">of {ancientSecrets.length} total</div>
          </div>
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="completed-projects-section">
          <h2>Completed Projects</h2>
          {completedProjects.length > 0 ? (
            <div className="completed-list">
              {completedProjects.map(project => (
                <Link
                  key={project.id}
                  to={`/project/${project.id}`}
                  className="completed-project-card"
                >
                  <div className="completed-project-image">{project.image}</div>
                  <div className="completed-project-info">
                    <h3>{project.title}</h3>
                    <p className="completed-points">+{project.wisdomPoints} wisdom points</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="empty-section">
              <p>No projects completed yet. Start building to earn wisdom points!</p>
              <Link to="/" className="start-building-btn">
                Browse Projects
              </Link>
            </div>
          )}
        </div>

        <div className="secrets-section">
          <h2>Ancient Woodworking Secrets</h2>
          <div className="secrets-grid">
            {unlockedSecrets.map(secret => (
              <div key={secret.id} className="secret-card unlocked">
                <div className="secret-icon">🔓</div>
                <h3>{secret.name}</h3>
                <p>{secret.description}</p>
                <div className="secret-badge">Unlocked</div>
              </div>
            ))}

            {availableSecrets.slice(0, 3).map(secret => (
              <div key={secret.id} className="secret-card locked">
                <div className="secret-icon">🔒</div>
                <h3>{secret.name}</h3>
                <p>{secret.description}</p>
                <div className="secret-requirement">
                  {secret.pointsRequired} points required
                </div>
                <div className="secret-progress">
                  <div className="secret-progress-bar">
                    <div
                      className="secret-progress-fill"
                      style={{ width: `${Math.min((progress.wisdomPoints / secret.pointsRequired) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <span>{progress.wisdomPoints} / {secret.pointsRequired}</span>
                </div>
              </div>
            ))}
          </div>

          {nextSecret && (
            <div className="next-secret-hint">
              <h3>🔮 Next Secret: {nextSecret.name}</h3>
              <p>
                Earn {nextSecret.pointsRequired - progress.wisdomPoints} more wisdom points to unlock
                "{nextSecret.name}"
              </p>
            </div>
          )}
        </div>

        <div className="achievements-section">
          <h2>Achievements</h2>
          <div className="achievements-grid">
            {completedProjects.length >= 1 && (
              <div className="achievement-card">
                <div className="achievement-icon">🌟</div>
                <h3>First Build</h3>
                <p>Complete your first project</p>
              </div>
            )}
            {completedProjects.length >= 3 && (
              <div className="achievement-card">
                <div className="achievement-icon">🏆</div>
                <h3>Master Builder</h3>
                <p>Complete 3 projects</p>
              </div>
            )}
            {progress.wisdomPoints >= 500 && (
              <div className="achievement-card">
                <div className="achievement-icon">👑</div>
                <h3>Wisdom Seeker</h3>
                <p>Earn 500 wisdom points</p>
              </div>
            )}
            {unlockedSecrets.length >= 3 && (
              <div className="achievement-card">
                <div className="achievement-icon">📜</div>
                <h3>Keeper of Secrets</h3>
                <p>Unlock 3 ancient secrets</p>
              </div>
            )}
            {completedProjects.length === 0 && (
              <div className="achievement-card locked-achievement">
                <div className="achievement-icon">🔒</div>
                <h3>More Achievements</h3>
                <p>Complete projects to unlock achievements</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressDashboard
