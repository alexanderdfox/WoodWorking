# Biblical Woodworking App

A prototype web application for designing, planning, and building woodworking projects inspired by Scripture. This app helps users learn biblical woodworking techniques while creating beautiful projects with modern safety adaptations.

## Features

### 📋 Project Blueprints
- Step-by-step plans for biblical projects (Noah's Ark, Solomon's Temple furniture, altars, bowls)
- Biblical wood types (acacia, olive, cedar)
- Ancient joinery techniques explained
- Auto-calculate wood dimensions, quantities, and cut sequences

### 🥽 AR Visualization
- **Marker-based AR** using AR.js and A-Frame
- Real-time 3D model visualization in your space
- Camera-based tracking with Hiro marker pattern
- Adjustable scale controls
- 3D geometries for each project type (box, cylinder, etc.)
- Works on mobile devices with camera access

### 📖 Scripture Integration
- Relevant Bible verses for each project
- Historical context and explanations
- Ancient techniques documentation
- Modern adaptations for safety

### 🔨 Modern Adaptation & Safety
- Safety notes for each step
- Modern tool recommendations
- Material calculators with scale adjustment
- Step-by-step guidance

### 👥 Community & Sharing
- Community gallery with user projects
- Share tips and modifications
- Like and comment on projects
- Filter by project type

### 🎮 Gamification
- Wisdom points system
- Level progression
- Ancient secrets unlocked by points
- Achievements system
- Progress tracking

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Deploying to GitHub Pages

This app is configured for GitHub Pages deployment. See [DEPLOY.md](./DEPLOY.md) for detailed deployment instructions.

**Quick deploy:**
1. Push code to GitHub
2. Enable GitHub Pages in repository settings (Source: GitHub Actions)
3. The workflow will automatically build and deploy on every push to `main`

The app will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Project Structure

```
biblical-woodworking-app/
├── src/
│   ├── components/          # React components
│   │   ├── ProjectSelection.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── ARVisualization.jsx
│   │   ├── CommunityGallery.jsx
│   │   └── ProgressDashboard.jsx
│   ├── data/
│   │   └── projects.js      # Project data and user progress
│   ├── App.jsx              # Main app component with routing
│   ├── App.css              # App styles
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Design Features

- **Warm, wood-textured color palette**: Browns, golds, deep greens
- **Biblical motifs**: Subtle integration of arches, scrolls, and traditional patterns
- **Responsive design**: Works on desktop, tablet, and mobile
- **Modern, intuitive interface**: Easy navigation and clear visual hierarchy

## Technology Stack

- **React 18** - UI framework
- **React Router** - Navigation and routing
- **Vite** - Build tool and dev server
- **CSS3** - Styling with custom properties and gradients
- **LocalStorage** - User progress persistence

## Future Enhancements

- Real AR integration (ARKit/ARCore)
- 3D model rendering
- Backend API for community features
- User authentication
- Project customization tools
- Video tutorials
- Material ordering integration
- Advanced project search and filters

## License

This is a prototype application created for demonstration purposes.

## Credits

Inspired by biblical woodworking traditions and the craftsmanship described in Scripture.
