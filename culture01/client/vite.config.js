import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000' },
  },
  // `npm run build:demo` → një skedar i vetëm JS, pa server (për live preview)
  build: mode === 'demo'
    ? { outDir: 'dist-demo', rollupOptions: { output: { inlineDynamicImports: true } } }
    : {},
}));
