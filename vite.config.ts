import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

// https://vitejs.dev/config https://vitest.dev/config
export default defineConfig(({command, mode}) => ({
  appType: 'spa',
  server: {
    port: 9000,
    host: true,
  },
  preview: {
 port: 9000,
 host: mode === 'production' ? '0.0.0.0' : 'localhost',
},
  plugins: [react(), tsconfigPaths()],
  build: {
    rollupOptions: {
      output: {
        assetFileNames: `assets/[name].[ext]`,
        manualChunks: {
          'three-vendor': ['three', '@johh/three-effectcomposer', 'three-orbit-controls'],
          'motion-vendor': ['framer-motion', 'gsap', 'animejs'],
          'lottie-vendor': ['react-lottie', 'lottie-web'],
          'icons-vendor': ['react-icons'],
          'react-vendor': ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  },
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: '.vitest/setup',
    include: ['**/test.{ts,tsx}']
  }
}))
