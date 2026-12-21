import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // 어느 경로 아래에 올려도 돌도록 상대 경로로 만든다(GitHub Pages: /jeongdo-slides/)
  base: './',
  plugins: [react(), tailwindcss()],
  build: { outDir: 'dist', emptyOutDir: true, sourcemap: false },
  server: { port: 5181 },
  preview: { port: 4173 },
});
