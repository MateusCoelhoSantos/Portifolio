import { useCallback, useEffect, useState } from 'react';
import { local } from '../lib/store';

export type Theme = 'light' | 'dark';

/** O tema inicial é aplicado por um script no <head>, antes da primeira pintura. */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0e0f0d' : '#f6f4ef');
  }, [theme]);

  // Só guarda quando a pessoa escolhe; sem escolha, segue o sistema.
  const toggle = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      local.set('theme', next);
      return next;
    });
  }, []);

  return { theme, toggle };
}
