import { categorias } from '../data/loja.js';
import { linkWhatsapp } from '../data/links.js';
import { imagem } from '../lib/imagens.js';
import { Icone } from './Icone.jsx';

export function Categorias() {
  return (
    <section id="categorias" className="secao">
      <div className="container">
        <header className="secao__cabeca" data-revelar>
          <p className="sobretitulo">Nossos produtos</p>
          <h2>O que você encontra</h2>
          <p className="secao__apoio">Toque numa categoria para perguntar pelo WhatsApp o que temos hoje na loja.</p>
        </header>

        <ul className="categorias">
          {categorias.map((c, i) => (
            <li key={c.nome} data-revelar style={{ '--atraso': `${i * 70}ms` }}>
              <a
                className="cartao"
                href={linkWhatsapp(`Olá! Vim pelo site e gostaria de saber sobre os produtos de ${c.nome.toLowerCase()}.`)}
                target="_blank"
                rel="noopener"
              >
                <img src={imagem(c.imagem)} alt="" loading="lazy" />
                <span className="cartao__texto">
                  <span className="cartao__nome">{c.nome}</span>
                  <span className="cartao__desc">{c.texto}</span>
                  <span className="cartao__acao">
                    Consultar <Icone nome="seta" tamanho={16} />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
