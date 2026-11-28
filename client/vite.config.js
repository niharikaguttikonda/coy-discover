import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The frontend calls /api/*, Vite forwards it to the Express server on :3001
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target: 'http://localhost:3001', rewrite: (p) => p.replace(/^\/api/, '') }
    }
  }
});
