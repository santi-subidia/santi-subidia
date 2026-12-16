import { defineConfig } from 'vite';
import { renderPage } from './src/render/page';

export default defineConfig({
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  plugins: [
    {
      // Inserta el HTML de la página en index.html al servir y al compilar.
      // Vite reinicia el servidor de desarrollo si cambian los datos o las plantillas.
      name: 'render-portfolio',
      transformIndexHtml: (html) => html.replace('<!--app-->', renderPage()),
    },
  ],
});
