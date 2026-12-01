import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { ui } from './src/content.ts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// Título e descrição vêm de src/content.ts, a única fonte dos textos (em português, o idioma padrão).
function pageMeta(): Plugin {
  return {
    name: 'page-meta',
    transformIndexHtml(html) {
      return html
        .replace('<title></title>', `<title>${esc(ui.pt['meta.title'])}</title>`)
        .replace('<meta name="description" content="" />', `<meta name="description" content="${esc(ui.pt['meta.desc'])}" />`);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageMeta()],
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'], css: false, include: ['src/**/*.test.{ts,tsx}'] },
});
