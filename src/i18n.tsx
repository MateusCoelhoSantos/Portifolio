import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ui, type Lang } from './content';
import { local } from './lib/store';

type Key = keyof (typeof ui)['pt'];
interface I18n { lang: Lang; setLang: (l: Lang) => void; t: (key: Key) => string }

const Ctx = createContext<I18n | null>(null);

/**
 * O servidor e a primeira renderização do navegador usam sempre português,
 * para a hidratação bater com o HTML pré-gerado. Logo depois, o efeito troca
 * para o idioma salvo ou o do navegador.
 */
export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    const saved = local.get('lang');
    if (saved === 'pt' || saved === 'en') setLangState(saved);
    else if (!navigator.language.toLowerCase().startsWith('pt')) setLangState('en');
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = ui[lang]['meta.title'];
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui[lang]['meta.desc']);
  }, [lang]);

  const value = useMemo<I18n>(() => ({
    lang,
    setLang: (l) => { setLangState(l); local.set('lang', l); },
    t: (key) => ui[lang][key],
  }), [lang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const v = useContext(Ctx);
  if (!v) throw new Error('useI18n precisa estar dentro de LangProvider');
  return v;
}
