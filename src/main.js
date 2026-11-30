import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ui } from './content.js';
import { experienceHtml, projectsHtml, skillsHtml } from './render.js';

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

function renderLists() {
  $('#experience').innerHTML = experienceHtml(lang);
  $('#projects').innerHTML = projectsHtml(lang);
  $('#skills').innerHTML = skillsHtml(lang);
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
  setMenu(menuBtn.getAttribute('aria-expanded') === 'true');
  renderLists();
}

$('#lang').addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  store.set('lang', lang);
  applyLang();
  ScrollTrigger.refresh();
});

/* ---------- Menu no celular ---------- */
const menuBtn = $('#menu');
const mobileNav = $('#mobile-nav');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', t(open ? 'aria.menuClose' : 'aria.menu'));
  menuBtn.classList.toggle('open', open);
  mobileNav.hidden = !open;
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
mobileNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); }
});
matchMedia('(min-width: 768px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

/* ---------- Tema ---------- */
function setTheme(theme, save = true) {
  root.dataset.theme = theme;
  if (save) store.set('theme', theme); // só guarda quando a pessoa escolhe; sem escolha, segue o sistema
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#0e0f0d' : '#f6f4ef';
}
$('#theme').addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light', false);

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
  // Um momento principal: a abertura da página.
  // A foto não entra na animação: ela é a imagem principal e deve aparecer assim que carregar.
  gsap.from('.hero-item', { y: 32, autoAlpha: 0, duration: 1, ease: 'expo.out', stagger: 0.1 });

  // Experiência e projetos entram em sequência ao chegar na tela; o resto fica parado.
  gsap.set('.reveal', { autoAlpha: 0, y: 20 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 90%',
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1, overwrite: true }),
  });
}

/* ---------- Início ---------- */
$('#year').textContent = new Date().getFullYear();
applyLang();
animate();
