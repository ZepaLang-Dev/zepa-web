// Generated shape: web_vite_config(frontend, backend) in Zepa.
// Zepa serves the HTML shell + page props; Vite serves assets/HMR
// in dev (web_dev_proxy) and writes public/build/.vite/manifest.json
// in prod, which web_asset_tags reads.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': 'http://127.0.0.1:8000',
      '/login': 'http://127.0.0.1:8000',
      '/logout': 'http://127.0.0.1:8000',
    },
  },
  build: {
    manifest: true,
    outDir: 'public/build',
    emptyOutDir: true,
    rollupOptions: { input: 'src/main.jsx' },
  },
})
