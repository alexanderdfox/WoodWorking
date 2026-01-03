# Quick Start Guide

## Running the App

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** to the URL shown (typically `http://localhost:5173`)

## App Features Overview

### 🏠 Home Screen (Project Selection)
- Browse all available biblical woodworking projects
- Filter by completion status
- See difficulty levels, time estimates, and wisdom points
- View wood types for each project

### 📋 Project Detail Screen
- **Scripture Tab**: View Bible verses, historical context, ancient techniques, and modern adaptations
- **Build Instructions Tab**: 
  - Material calculator with scale adjustment
  - Step-by-step build instructions
  - Safety alerts for each step
  - Mark steps as complete
  - Complete project to earn wisdom points

### 🥽 AR Visualization
- Preview projects in different environments
- Simulated AR interface (full implementation would use ARKit/ARCore)
- Environment selection (home, temple, workshop, garden)
- Model information and controls

### 👥 Community Gallery
- Browse community projects
- Filter by project type
- View tips and modifications
- Share your own projects
- Like and comment (prototype interface)

### 📊 Progress Dashboard
- View your wisdom points and level
- See completed projects
- Unlock ancient woodworking secrets
- Track achievements
- See progress toward next level

## Sample Projects Included

1. **Noah's Ark Model** - Intermediate (150 points)
2. **Solomon's Temple Table** - Advanced (200 points)
3. **Biblical Altar** - Beginner (100 points)
4. **Olive Wood Bowl** - Beginner (75 points)

## Testing the Features

1. **Complete a Project**:
   - Navigate to a project
   - Switch to "Build Instructions" tab
   - Click through steps
   - Click "Complete Project" to earn wisdom points

2. **Check Progress**:
   - Go to "Progress" in navigation
   - See your wisdom points and level
   - View unlocked secrets

3. **Explore Community**:
   - Go to "Community" section
   - Browse sample projects
   - Try sharing a project

4. **Try AR Visualization**:
   - Open any project
   - Click "View in AR" button
   - Select different environments
   - Toggle AR mode

## Notes

- Progress is stored in browser localStorage
- All data is currently client-side (prototype)
- AR visualization is a mockup (full implementation would require device cameras and AR frameworks)
- Community posts are sample data (full implementation would use a backend)

Enjoy exploring biblical woodworking! 🪵✨
