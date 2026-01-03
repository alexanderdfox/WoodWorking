import { useState } from 'react'
import './CommunityGallery.css'

const communityPosts = [
  {
    id: 1,
    author: "David the Craftsman",
    project: "Noah's Ark Model",
    image: "📦",
    description: "Completed my ark model! Used acacia wood as specified. The mortise and tenon joints were challenging but very satisfying.",
    date: "2 days ago",
    likes: 24,
    comments: 8,
    tips: [
      "Take your time with the joinery - it's worth it!",
      "Use a good quality sealant for the pitch coating"
    ]
  },
  {
    id: 2,
    author: "Sarah of Bethany",
    project: "Olive Wood Bowl",
    image: "🍯",
    description: "My first olive wood project! The grain is absolutely beautiful. Made this as a gift for my mother.",
    date: "5 days ago",
    likes: 31,
    comments: 12,
    tips: [
      "Olive wood can be tricky - keep your tools sharp!",
      "The finish really brings out the natural beauty"
    ]
  },
  {
    id: 3,
    author: "Solomon's Descendant",
    project: "Solomon's Temple Table",
    image: "🪑",
    description: "A labor of love. Spent 80+ hours on this piece. The carving was the most rewarding part.",
    date: "1 week ago",
    likes: 67,
    comments: 15,
    tips: [
      "Start with simpler projects before attempting this one",
      "The gold leaf adds an amazing touch but isn't necessary",
      "Practice the decorative carving on scrap wood first"
    ]
  },
  {
    id: 4,
    author: "The Carpenter's Apprentice",
    project: "Biblical Altar",
    image: "🔥",
    description: "Built this altar for our home Bible study group. The acacia wood was perfect for this project.",
    date: "2 weeks ago",
    likes: 18,
    comments: 5,
    tips: [
      "Scale it appropriately for your space",
      "The horn design is traditional and beautiful"
    ]
  },
  {
    id: 5,
    author: "Woodworker Ezra",
    project: "Noah's Ark Model",
    image: "📦",
    description: "Modified the design to create a display case version. Added LED lighting inside to show the interior structure.",
    date: "3 weeks ago",
    likes: 42,
    comments: 19,
    tips: [
      "Don't be afraid to adapt designs to your needs",
      "Modern lighting can enhance traditional designs"
    ]
  },
  {
    id: 6,
    author: "Rebecca's Workshop",
    project: "Olive Wood Bowl",
    image: "🍯",
    description: "Made a set of three bowls in different sizes. Great practice project and beautiful results!",
    date: "1 month ago",
    likes: 29,
    comments: 9,
    tips: [
      "Making multiples helps you improve with each one",
      "Olive wood grain patterns vary - embrace the uniqueness"
    ]
  }
]

function CommunityGallery() {
  const [selectedPost, setSelectedPost] = useState(null)
  const [filter, setFilter] = useState('all')
  const [newPost, setNewPost] = useState({ project: '', description: '', tips: '' })

  const filteredPosts = filter === 'all' 
    ? communityPosts 
    : communityPosts.filter(post => post.project.toLowerCase().includes(filter.toLowerCase()))

  const handleSubmitPost = (e) => {
    e.preventDefault()
    alert('In a full implementation, this would post to a backend server and appear in the gallery.')
    setNewPost({ project: '', description: '', tips: '' })
  }

  return (
    <div className="community-gallery">
      <div className="page-header">
        <h1 className="page-title">Community Gallery</h1>
        <p className="page-subtitle">
          Share your creations, learn from others, grow in the craft
        </p>
      </div>

      <div className="gallery-controls">
        <div className="filter-section">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Projects
          </button>
          <button
            className={`filter-btn ${filter === "noah's ark" ? 'active' : ''}`}
            onClick={() => setFilter("Noah's Ark Model")}
          >
            Noah's Ark
          </button>
          <button
            className={`filter-btn ${filter === 'bowl' ? 'active' : ''}`}
            onClick={() => setFilter('Olive Wood Bowl')}
          >
            Olive Wood Bowl
          </button>
          <button
            className={`filter-btn ${filter === 'table' ? 'active' : ''}`}
            onClick={() => setFilter("Solomon's Temple Table")}
          >
            Temple Table
          </button>
          <button
            className={`filter-btn ${filter === 'altar' ? 'active' : ''}`}
            onClick={() => setFilter('Biblical Altar')}
          >
            Altar
          </button>
        </div>
      </div>

      <div className="share-section">
        <h2>Share Your Project</h2>
        <form className="share-form" onSubmit={handleSubmitPost}>
          <div className="form-group">
            <label>Project Name</label>
            <input
              type="text"
              value={newPost.project}
              onChange={(e) => setNewPost({ ...newPost, project: e.target.value })}
              placeholder="Which project did you build?"
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={newPost.description}
              onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
              placeholder="Tell us about your experience building this project..."
              rows="4"
              required
            />
          </div>
          <div className="form-group">
            <label>Tips & Modifications (optional)</label>
            <textarea
              value={newPost.tips}
              onChange={(e) => setNewPost({ ...newPost, tips: e.target.value })}
              placeholder="Share any tips, modifications, or lessons learned..."
              rows="3"
            />
          </div>
          <button type="submit" className="submit-button">
            Share Project
          </button>
        </form>
      </div>

      <div className="gallery-grid">
        {filteredPosts.map(post => (
          <div
            key={post.id}
            className="gallery-card"
            onClick={() => setSelectedPost(post)}
          >
            <div className="card-image">{post.image}</div>
            <div className="card-content">
              <div className="card-header">
                <h3>{post.author}</h3>
                <span className="post-date">{post.date}</span>
              </div>
              <p className="project-name">{post.project}</p>
              <p className="card-description">{post.description}</p>
              <div className="card-stats">
                <span>❤️ {post.likes}</span>
                <span>💬 {post.comments}</span>
                <span>💡 {post.tips.length} tips</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div className="modal-overlay" onClick={() => setSelectedPost(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedPost(null)}>×</button>
            <div className="modal-header">
              <div className="modal-image">{selectedPost.image}</div>
              <div>
                <h2>{selectedPost.author}</h2>
                <p className="modal-project">{selectedPost.project}</p>
                <p className="modal-date">{selectedPost.date}</p>
              </div>
            </div>
            <div className="modal-body">
              <p className="modal-description">{selectedPost.description}</p>
              <div className="modal-tips">
                <h3>💡 Tips & Insights</h3>
                <ul>
                  {selectedPost.tips.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <div className="modal-stats">
                <span>❤️ {selectedPost.likes} likes</span>
                <span>💬 {selectedPost.comments} comments</span>
              </div>
              <div className="modal-actions">
                <button className="action-btn">❤️ Like</button>
                <button className="action-btn">💬 Comment</button>
                <button className="action-btn">🔗 Share</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {filteredPosts.length === 0 && (
        <div className="empty-state">
          <p>No posts found for this filter.</p>
        </div>
      )}
    </div>
  )
}

export default CommunityGallery
