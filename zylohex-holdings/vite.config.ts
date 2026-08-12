import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// ZyloHex Holdings. Vite configuration.
// host 0.0.0.0 and allowedHosts: true are required so the site can be
// previewed from the sandbox's proxied origin. Remove or tighten
// allowedHosts before production deployment.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  build: {
    target: 'es2020',
    assetsInlineLimit: 4096,
    sourcemap: false,
  },
});
