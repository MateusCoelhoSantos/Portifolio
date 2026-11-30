import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { ui } from './src/content.js';
import { esc, experienceHtml, projectsHtml, skillsHtml } from './src/render.js';

// Preenche o index.html com o texto em português vindo de src/content.js.
// Assim o conteúdo existe no HTML antes de qualquer JavaScript rodar,
// e há uma única fonte para os textos (inclusive title e description).
function staticContent() {
  const pt = ui.pt;
  return {
    name: 'static-content',
    transformIndexHtml(html) {
      return html
        .replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g,
          (m, open, tag, key, close) => (pt[key] !== undefined ? open + esc(pt[key]) + close : m))
        .replace(/<title>[^<]*<\/title>/, `<title>${esc(pt['meta.title'])}</title>`)
        .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(pt['meta.desc'])}$2`)
        .replace('<ol id="experience" class="space-y-10"></ol>', `<ol id="experience" class="space-y-10">${experienceHtml('pt')}</ol>`)
        .replace('<div id="projects"></div>', `<div id="projects">${projectsHtml('pt')}</div>`)
        .replace('<div id="skills" class="grid gap-x-10 gap-y-8 sm:grid-cols-2"></div>', `<div id="skills" class="grid gap-x-10 gap-y-8 sm:grid-cols-2">${skillsHtml('pt')}</div>`);
    },
  };
}

export default defineConfig({ plugins: [tailwindcss(), staticContent()] });
