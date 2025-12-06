import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // allow this host/domain
    host: true, // allows external access
    cors: true, // enable CORS (optional if needed)
    origin: 'https://7daa27fb7db0.ngrok-free.app', // allow this origin
  },
})
