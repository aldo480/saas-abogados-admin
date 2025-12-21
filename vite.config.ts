import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import svgr from 'vite-plugin-svgr'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'production'

  return {
    plugins: [
      react(),
      svgr({
        include: '**/*.svg',
      })
    ],
    build: {
      minify: isProduction ? 'terser' : 'esbuild',
      terserOptions: isProduction ? {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      } : undefined,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            editor: ['@tiptap/react', '@tiptap/starter-kit'],
          },
        },
      },
    },
    server: {
      proxy: env.VITE_API_URL?.startsWith('https') ? {
        '/api': {
          target: env.VITE_API_URL.replace('/api', ''),
          changeOrigin: true,
          secure: true,
          cookieDomainRewrite: 'localhost',
        }
      } : undefined
    }
  }
})