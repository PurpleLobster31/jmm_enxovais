import { useEffect, useState } from 'react';

// Retorna o id da seção visível no momento, para destacar o item do menu.
export function useSecaoAtiva(ids) {
  const [ativa, setAtiva] = useState(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => e.isIntersecting && setAtiva(e.target.id));
      },
      // Considera "ativa" a seção que cruza a faixa logo abaixo do cabeçalho.
      { rootMargin: '-35% 0px -60% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, [ids]);

  return ativa;
}
