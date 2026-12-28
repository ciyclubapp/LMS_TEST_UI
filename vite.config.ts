import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: { outDir: '../dist', emptyOutDir: true },
  // Relative paths, so the build also works from a sub-folder.
  base: './',
  plugins: [react(), tailwindcss()],
});
