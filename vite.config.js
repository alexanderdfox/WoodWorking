import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages deployment
// For root deployment (username.github.io), use '/'
// For subpath deployment (username.github.io/repo-name), use '/repo-name/'
// Default to '/' for local development
// GitHub Actions workflow sets VITE_BASE_PATH if needed
const base = process.env.VITE_BASE_PATH || '/'

export default defineConfig({
  plugins: [react()],
  base: base,
})
