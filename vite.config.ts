import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Путь соответствует адресу проекта на GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: '/multimedia-education-builder/',
});
