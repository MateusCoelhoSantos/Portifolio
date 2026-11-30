// HTML das listas. Usado no navegador (src/main.js) e no build (vite.config.js),
// para que o site já venha com o conteúdo no HTML, mesmo sem JavaScript.
import { ui, experience, projects, skills } from './content.js';

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const arrow = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

export const experienceHtml = (lang) => experience.map((job) => `
    <li class="job reveal">
      <p class="font-mono text-sm text-muted">${esc(job.period[lang])}</p>
      <div>
        <h3>${esc(job.role[lang])}</h3>
        <p class="text-accent">${esc(job.company)}</p>
        <ul>${job.points[lang].map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </li>`).join('');

export const projectsHtml = (lang) => projects.map((p) => `
    <article class="project reveal">
      <h3>${esc(p.name)}</h3>
      <div class="space-y-4">
        <p class="text-muted">${esc(p.desc[lang])}</p>
        <ul class="tags">${p.tags.map((tag) => `<li class="tag">${esc(tag)}</li>`).join('')}</ul>
        <a class="project-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(ui[lang]['project.view'])} ${arrow}</a>
      </div>
    </article>`).join('');

export const skillsHtml = (lang) => skills.map((g) => `
    <div>
      <h3 class="mb-3 text-sm text-muted">${esc(g.group[lang])}</h3>
      <ul class="flex flex-wrap gap-2">${g.items.map((i) => `<li class="tag !text-ink">${esc(i)}</li>`).join('')}</ul>
    </div>`).join('');
