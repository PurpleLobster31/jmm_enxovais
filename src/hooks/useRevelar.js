import { useEffect } from 'react';

// Surgimento suave ao rolar para elementos com [data-revelar].
// Sem JavaScript, ou com movimento reduzido, tudo fica visível.
export function useRevelar() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add('revelado');
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px' },
    );

    const alvos = document.querySelectorAll('[data-revelar]');
    alvos.forEach((el) => {
      // O que já está na tela ao carregar aparece sem esperar.
      if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
      el.classList.add('revelar');
      observador.observe(el);
    });
    return () => observador.disconnect();
  }, []);
}
