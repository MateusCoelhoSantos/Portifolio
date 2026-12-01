import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollToPlugin);

const HEADER = 72; // altura do menu fixo + um respiro

/**
 * Cliques em links internos (#sobre, #projetos...) deslizam até a seção com uma curva suave,
 * em vez de pular. Depois, o foco vai para o título da seção, para quem usa teclado ou leitor de tela.
 * Com "reduzir movimento" ligado no sistema, o navegador faz o salto normal.
 */
export function useSmoothAnchors() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : document.documentElement;
      if (!target) return;
      e.preventDefault();

      const top = id && id !== 'top' ? target.getBoundingClientRect().top + scrollY - HEADER + 8 : 0;
      const distance = Math.abs(top - scrollY);
      gsap.to(window, {
        scrollTo: { y: Math.max(0, top), autoKill: true }, // rolar com o mouse durante o trajeto cancela a animação
        duration: Math.min(1.6, 0.7 + distance / 2800),
        ease: 'power3.inOut',
        onComplete: () => {
          history.pushState(null, '', id && id !== 'top' ? `#${id}` : location.pathname + location.search);
          const focusTarget = target.querySelector<HTMLElement>('h2') ?? target;
          if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
          focusTarget.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
