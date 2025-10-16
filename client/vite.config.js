import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        quietDeps: true,
        logger: {
          warn: () => {}
        }
      }
    }
  },
  resolve: {
    alias: {
      // This helps with the buffer warning
      buffer: 'buffer/',
    },
  },
  define: {
    // This helps with the buffer warning
    'process.env': {},
    global: 'globalThis',
  },
  optimizeDeps: {
    esbuildOptions: {
      // This helps with the buffer warning
      define: {
        global: 'globalThis',
      },
    },
  },
})
