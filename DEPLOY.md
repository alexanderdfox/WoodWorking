# Deploying to GitHub Pages

This guide will help you deploy the Biblical Woodworking App to GitHub Pages.

## Option 1: Automatic Deployment with GitHub Actions (Recommended)

The repository includes a GitHub Actions workflow that automatically builds and deploys your app when you push to the `main` branch.

### Setup Steps:

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click **Settings** → **Pages**
   - Under "Source", select **GitHub Actions**
   - Save the settings

3. **Configure the base path** (if needed):
   - The workflow automatically uses your repository name
   - For root deployment (username.github.io), edit `.github/workflows/deploy.yml`:
     - Change `VITE_BASE_PATH: /${{ github.event.repository.name }}/` to `VITE_BASE_PATH: /`

4. **Push to trigger deployment**:
   - The workflow will run automatically on every push to `main`
   - You can also trigger it manually from the **Actions** tab
   - Wait for the workflow to complete (check the Actions tab)

5. **Access your app**:
   - Your app will be available at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Option 2: Manual Deployment

If you prefer to deploy manually:

1. **Build the app**:
   ```bash
   npm run build
   ```
   
   For a subpath (if repo name is "Woodworking"):
   ```bash
   VITE_BASE_PATH=/Woodworking/ npm run build
   ```

2. **Push the dist folder**:
   - Enable GitHub Pages in Settings → Pages
   - Select the `gh-pages` branch and `/ (root)` folder
   - Push the `dist` folder contents to the `gh-pages` branch

   Or use the `gh-pages` package:
   ```bash
   npm install --save-dev gh-pages
   ```
   
   Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
   
   Then run:
   ```bash
   npm run deploy
   ```

## Configuring Base Path

The app is configured to work with GitHub Pages subpaths. If your repository is named differently, you may need to adjust:

1. **In `vite.config.js`**: The base path is set via `VITE_BASE_PATH` environment variable (defaults to `/`)
2. **For root deployment** (username.github.io): Set base to `/`
3. **For subpath deployment**: Set base to `/repository-name/`

The GitHub Actions workflow automatically sets the base path based on your repository name.

## Troubleshooting

- **404 errors on refresh**: Make sure the base path is correctly configured
- **Assets not loading**: Check that the base path matches your repository name
- **Build fails**: Ensure all dependencies are installed (`npm ci`)
- **Pages not updating**: Check the Actions tab for workflow status and errors

## Notes

- The app uses React Router, which requires server configuration for client-side routing
- GitHub Pages serves static files, so the base path configuration is essential
- All routes should work correctly when navigating from the home page
- Direct URL access may require proper base path configuration
