import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'react-icons', 'framer-motion']
  },
  server: {
    port: 3000,
    open: true
  }
})
