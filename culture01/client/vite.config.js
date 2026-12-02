import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  // demo: rrugë relative, që faqja të punojë nga çdo dosje
  base: mode === 'demo' ? './' : '/',
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:4000' },
    fs: { allow: ['..'] }, // demo lexon supabase/seed/*.json
  },
  build: mode === 'demo'
    ? { outDir: 'dist-demo', rollupOptions: { output: { inlineDynamicImports: true } } }
    : {},
}));
