import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { useTheme } from '../hooks/useTheme';
import { useActiveSection } from '../hooks/useActiveSection';

const links = [
  ['#sobre', 'nav.about'], ['#experiencia', 'nav.experience'], ['#projetos', 'nav.projects'],
  ['#tecnologias', 'nav.stack'], ['#contato', 'nav.contact'],
] as const;

const sectionIds = ['sobre', 'experiencia', 'projetos', 'arquitetura', 'tecnologias', 'contato'] as const;
const alias = { arquitetura: 'projetos' }; // o diagrama faz parte dos projetos

export function Header() {
  const { lang, setLang, t } = useI18n();
  const { toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds, alias);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        document.getElementById('menu')?.focus();
      }
    };
    const mq = matchMedia('(min-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => { if (e.matches) setOpen(false); };
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onChange);
    return () => { document.removeEventListener('keydown', onKey); mq.removeEventListener('change', onChange); };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="logo font-display text-lg font-bold tracking-tight" aria-label="mc. Mateus Coelho">mc<span className="text-accent">.</span></a>
        <nav className="hidden items-center gap-7 text-sm md:flex" aria-label="Principal">
          {links.map(([href, key]) => <a key={href} className="nav-link" href={href} aria-current={active === href.slice(1) ? 'true' : undefined}>{t(key)}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button id="menu" className={`chip md:!hidden ${open ? 'open' : ''}`} type="button" aria-expanded={open} aria-controls="mobile-nav"
            aria-label={t(open ? 'aria.menuClose' : 'aria.menu')} onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path className="menu-open" d="M4 7h16M4 12h16M4 17h16" /><path className="menu-close" d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
          <button id="lang" className="chip" type="button" aria-label={t('aria.langBtn')} onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}>
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>
          <button id="theme" className="chip" type="button" aria-label={t('aria.theme')} onClick={toggle}>
            <svg className="icon-sun" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            <svg className="icon-moon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className="mobile-nav md:hidden" aria-label="Principal" hidden={!open} onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="wrap">
          {links.map(([href, key]) => <a key={href} href={href} aria-current={active === href.slice(1) ? 'true' : undefined}>{t(key)}</a>)}
        </div>
      </nav>
    </header>
  );
}
