import { useEffect, useState } from 'react';
import { linkWhatsapp } from '../data/links.js';
import { useSecaoAtiva } from '../hooks/useSecaoAtiva.js';
import { imagem } from '../lib/imagens.js';
import { Icone } from './Icone.jsx';

export const SECOES = [
  { id: 'categorias', nome: 'Produtos' },
  { id: 'sobre', nome: 'Sobre' },
  { id: 'galeria', nome: 'Galeria' },
  { id: 'marcas', nome: 'Marcas' },
  { id: 'localizacao', nome: 'Localização' },
];
const IDS = SECOES.map((s) => s.id);

export function Topo() {
  const [aberto, setAberto] = useState(false);
  const [rolou, setRolou] = useState(false);
  const ativa = useSecaoAtiva(IDS);

  useEffect(() => {
    const aoRolar = () => setRolou(scrollY > 12);
    aoRolar();
    addEventListener('scroll', aoRolar, { passive: true });
    return () => removeEventListener('scroll', aoRolar);
  }, []);

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      document.querySelector('.topo__menu')?.focus();
    };
    document.addEventListener('keydown', aoTeclar);
    return () => document.removeEventListener('keydown', aoTeclar);
  }, [aberto]);

  return (
    <header className={`topo${rolou ? ' topo--rolou' : ''}${aberto ? ' topo--aberto' : ''}`}>
      <div className="container topo__linha">
        <a className="topo__logo" href="#inicio" onClick={() => setAberto(false)}>
          <img src={imagem('logo.webp')} alt="JMM Enxovais" width="600" height="194" />
        </a>

        <button
          className="topo__menu"
          type="button"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto((a) => !a)}
        >
          <span className="so-leitor">Menu</span>
          <span className="topo__barras" aria-hidden="true" />
        </button>

        <nav id="menu" className="menu" aria-label="Principal">
          <ul>
            {SECOES.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={ativa === s.id ? 'true' : undefined}
                  onClick={() => setAberto(false)}
                >
                  {s.nome}
                </a>
              </li>
            ))}
          </ul>
          <a className="botao botao--pequeno menu__acao" href={linkWhatsapp()} target="_blank" rel="noopener">
            <Icone nome="whatsapp" tamanho={18} />
            Fale conosco
          </a>
        </nav>
      </div>
    </header>
  );
}
