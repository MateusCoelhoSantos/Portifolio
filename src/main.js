import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ui, experience, projects, skills } from './content.js';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* localStorage pode falhar (aba anônima, bloqueio), então tudo passa por aqui */
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* ignora */ } },
};

/* ---------- Idioma ---------- */
let lang = (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en";
const saved = store.get('lang');
if (saved === 'pt' || saved === 'en') lang = saved;

const t = (key) => ui[lang][key] ?? key;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function renderLists() {
  $('#experience').innerHTML = experience.map((job) => `
    <li class="job reveal">
      <p class="font-mono text-sm text-muted">${esc(job.period[lang])}</p>
      <div>
        <h3>${esc(job.role[lang])}</h3>
        <p class="text-accent">${esc(job.company)}</p>
        <ul>${job.points[lang].map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </li>`).join('');

  $('#projects').innerHTML = projects.map((p) => `
    <article class="card reveal">
      <h3>${esc(p.name)}</h3>
      <p class="text-muted">${esc(p.desc[lang])}</p>
      <ul class="tags" aria-label="Tags">${p.tags.map((tag) => `<li class="tag">${esc(tag)}</li>`).join('')}</ul>
      <a class="card-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t('project.view'))} ↗</a>
    </article>`).join('');

  $('#skills').innerHTML = skills.map((g) => `
    <div class="reveal">
      <h3 class="mb-3 font-mono text-sm text-muted">${esc(g.group[lang])}</h3>
      <ul class="flex flex-wrap gap-2">${g.items.map((i) => `<li class="tag !text-ink">${esc(i)}</li>`).join('')}</ul>
    </div>`).join('');
}

function applyLang() {
  root.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (ui[lang][key] !== undefined) el.textContent = ui[lang][key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
  document.title = t('meta.title');
  document.querySelector('meta[name="description"]').content = t('meta.desc');
  $('#lang').textContent = lang === 'pt' ? 'EN' : 'PT';
  $('#lang').setAttribute('aria-label', t('aria.langBtn'));
  $('#theme').setAttribute('aria-label', t('aria.theme'));
  renderLists();
}

$('#lang').addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  store.set('lang', lang);
  applyLang();
  ScrollTrigger.refresh();
});

/* ---------- Tema ---------- */
function setTheme(theme) {
  root.dataset.theme = theme;
  store.set('theme', theme);
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0e0f0d' : '#f6f4ef';
}
$('#theme').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');

/* ---------- Copiar e-mail ---------- */
const toast = $('#toast');
let toastTimer;
$('#copy-email').addEventListener('click', async (e) => {
  const email = e.currentTarget.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    toast.textContent = t('contact.copied');
  } catch {
    toast.textContent = email; // sem permissão de área de transferência: mostra o e-mail
  }
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
});

/* ---------- Animações (GSAP) ---------- */
function animate() {
  if (reduceMotion) return;
  gsap.from('.hero-item', { y: 28, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 });

  gsap.set('.reveal', { autoAlpha: 0, y: 24 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.08, overwrite: true }),
  });
}

/* ---------- Início ---------- */
$('#year').textContent = new Date().getFullYear();
applyLang();
animate();
