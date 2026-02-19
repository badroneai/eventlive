import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// للعمل على GitHub Pages كصفحة مستقلة: base = '/eventlive/'
// محلياً أو على نطاقك: base = '/'
const base = process.env.GITHUB_PAGES === '1' ? '/eventlive/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore'],
          charts: ['recharts'],
        },
      },
    },
  },
})
