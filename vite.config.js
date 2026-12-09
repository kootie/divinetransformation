import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';

export default defineConfig({
  base: './',
  plugins: [{
    name: 'copy-site-assets',
    closeBundle() {
      cpSync('assets', 'dist/assets', { recursive: true });
      cpSync('forms', 'dist/forms', { recursive: true });
    },
  }],
});