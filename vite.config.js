import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/react-calculator/',   // ← YOUR REPO NAME HERE
  plugins: [react()],
})