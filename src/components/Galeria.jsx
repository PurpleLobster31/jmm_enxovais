import { useCallback, useEffect, useRef, useState } from 'react';
import { galeria } from '../data/loja.js';
import { imagem } from '../lib/imagens.js';
import { Icone } from './Icone.jsx';

export function Galeria() {
  const [indice, setIndice] = useState(null);
  const dialogo = useRef(null);
  const toque = useRef(null);
  const total = galeria.length;

  const ir = useCallback((passo) => setIndice((i) => (i + passo + total) % total), [total]);

  useEffect(() => {
    const d = dialogo.current;
    if (indice !== null && !d.open) d.showModal();
  }, [indice]);

  const aoTeclar = (e) => {
    if (e.key === 'ArrowRight') ir(1);
    if (e.key === 'ArrowLeft') ir(-1);
  };

  // Deslizar o dedo para os lados troca a foto.
  const aoTocar = (e) => (toque.current = e.touches[0].clientX);
  const aoSoltar = (e) => {
    if (toque.current === null) return;
    const dx = e.changedTouches[0].clientX - toque.current;
    if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
    toque.current = null;
  };

  const atual = indice !== null ? galeria[indice] : null;

  return (
    <section id="galeria" className="secao">
      <div className="container">
        <header className="secao__cabeca" data-revelar>
          <p className="sobretitulo">Galeria</p>
          <h2>Uma amostra do que temos</h2>
          <p className="secao__apoio">Consulte a disponibilidade na loja ou pelo WhatsApp.</p>
        </header>

        <ul className="galeria">
          {galeria.map((g, i) => (
            <li key={g.imagem} data-revelar style={{ '--atraso': `${(i % 4) * 60}ms` }}>
              <button
                type="button"
                className="galeria__botao"
                aria-haspopup="dialog"
                aria-label={`Ampliar foto: ${g.alt}`}
                onClick={() => setIndice(i)}
              >
                <img src={imagem(g.imagem)} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogo}
        className="ampliada"
        aria-label="Foto ampliada"
        onClose={() => setIndice(null)}
        onKeyDown={aoTeclar}
        onTouchStart={aoTocar}
        onTouchEnd={aoSoltar}
        onClick={(e) => e.target === dialogo.current && dialogo.current.close()}
      >
        {atual && (
          <figure className="ampliada__figura">
            <img key={atual.imagem} src={imagem(atual.imagem)} alt={atual.alt} />
            <figcaption>
              {atual.alt}
              <span className="ampliada__contagem">
                {indice + 1} / {total}
              </span>
            </figcaption>
          </figure>
        )}
        <button type="button" className="ampliada__botao ampliada__fechar" onClick={() => dialogo.current.close()}>
          <Icone nome="fechar" />
          <span className="so-leitor">Fechar</span>
        </button>
        <button type="button" className="ampliada__botao ampliada__anterior" onClick={() => ir(-1)}>
          <Icone nome="esquerda" />
          <span className="so-leitor">Foto anterior</span>
        </button>
        <button type="button" className="ampliada__botao ampliada__proxima" onClick={() => ir(1)}>
          <Icone nome="direita" />
          <span className="so-leitor">Próxima foto</span>
        </button>
      </dialog>
    </section>
  );
}
