import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import htmlLoja from './build/html-loja.js';

// O site fica na raiz do domínio. base '/' garante que o HTML pré-renderizado e o
// JavaScript usem as mesmas URLs de imagem (necessário para a hidratação do React).
export default defineConfig({
  base: '/',
  plugins: [react(), htmlLoja()],
  define: {
    __ANO_BUILD__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
