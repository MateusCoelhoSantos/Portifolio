import { useEffect, useState } from 'react';

/**
 * Diz qual seção está em foco na tela, para destacar o link certo no menu.
 * Vale a última seção cujo topo já passou de 35% da altura da tela; no fim da página, a última.
 */
export function useActiveSection(ids: readonly string[], alias: Record<string, string> = {}): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.35) current = id;
      }
      if (atEnd) current = ids[ids.length - 1];
      setActive(current ? (alias[current] ?? current) : null);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, [ids, alias]);

  return active;
}
