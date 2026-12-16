import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// A relative base keeps the build portable across GitHub Pages project sites,
// custom domains, and other static hosts. Routing uses URL hashes, so no
// server-side rewrite rules are needed.
export default defineConfig({
  plugins: [react()],
  base: './',
});
