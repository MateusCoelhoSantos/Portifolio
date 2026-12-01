import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Um momento principal (a abertura) e a entrada das linhas de experiência, projetos e do diagrama. */
export function useMotion(refreshKey: unknown) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-item', { y: 32, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1 });
      // Só opacity (nunca visibility): elementos ocultos não recebem foco, e quem navega por teclado pularia os projetos.
      gsap.set('.reveal', { opacity: 0, y: 20 });
      ScrollTrigger.batch('.reveal', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.1, overwrite: true }),
      });
    });
    return () => ctx.revert();
  }, []);

  // Idioma e dados novos mudam a altura da página.
  useEffect(() => { ScrollTrigger.refresh(); }, [refreshKey]);
}
