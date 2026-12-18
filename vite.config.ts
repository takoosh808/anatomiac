import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/anatomiac/', // GitHub Pages serves the site under the repo name
  plugins: [react()],
})
