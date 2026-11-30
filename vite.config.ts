import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

function figmaAssetResolver() {
  return {
    name: 'figma-asset-resolver',
    resolveId(id) {
      if (id.startsWith('figma:asset/')) {
        const filename = id.replace('figma:asset/', '')
        return path.resolve(__dirname, 'src/assets', filename)
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }

  const proxyTarget =
    env.VITE_PROXY_TARGET || env.VITE_API_PROXY_TARGET || 'http://localhost:18080'
  const allowedHosts = (
    env.VITE_ALLOWED_HOSTS ||
    'localhost,127.0.0.1,.luiz-antonio.site,.trycloudflare.com'
  )
    .split(',')
    .map((host) => host.trim())
    .filter(Boolean)
  const hmrHost = env.VITE_HMR_HOST

  return {
    plugins: [
      figmaAssetResolver(),
      react(),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    server: {
      host: '0.0.0.0',
      port: 5173,
      strictPort: true,
      allowedHosts,
      proxy: {
        '/api': {
          target: proxyTarget,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
      hmr: hmrHost
        ? {
            host: hmrHost,
            protocol: env.VITE_HMR_PROTOCOL || 'wss',
            clientPort: Number(env.VITE_HMR_CLIENT_PORT || 443),
          }
        : undefined,
      watch: env.VITE_USE_POLLING === 'true' ? { usePolling: true } : undefined,
    },

    preview: {
      host: '0.0.0.0',
      port: 5173,
      allowedHosts,
    },

    assetsInclude: ['**/*.svg', '**/*.csv'],
  }
})
