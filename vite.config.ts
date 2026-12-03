import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// './' makes asset paths relative, so the same build works on Vercel,
// a GitHub Pages project URL (/Portfolio/) and a custom domain.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
