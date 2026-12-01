import { loja } from '../data/loja.js';
import { linkWhatsapp } from '../data/links.js';
import { imagem } from '../lib/imagens.js';
import { Icone } from './Icone.jsx';
import { StatusLoja } from './StatusLoja.jsx';

// Foto em faixa de ponta a ponta. No celular ela vem em cima do texto; no computador fica ao fundo.
export function Inicio() {
  return (
    <section id="inicio" className="inicio">
      <div className="inicio__midia">
        <img
          className="inicio__foto"
          src={imagem('inicio-1920.webp')}
          srcSet={`${imagem('inicio-900.webp')} 900w, ${imagem('inicio-1920.webp')} 1920w`}
          sizes="100vw"
          alt=""
          fetchPriority="high"
        />
      </div>

      <div className="container inicio__grade">
        <div className="inicio__texto">
          <p className="sobretitulo">
            <Icone nome="coracao" tamanho={16} /> Desde {loja.desde} no Brás
          </p>
          <h1>
            Aconchego para <em>cada canto</em> da sua casa
          </h1>
          <p className="inicio__lead">
            Enxovais de cama, mesa, banho, infantil e utensílios, com o acolhimento e a atenção que você merece.
          </p>
          <div className="botoes">
            <a className="botao" href={linkWhatsapp()} target="_blank" rel="noopener">
              <Icone nome="whatsapp" tamanho={20} />
              Falar no WhatsApp
            </a>
            <a className="botao botao--contorno" href="#localizacao">
              Onde estamos
              <Icone nome="seta" tamanho={18} />
            </a>
          </div>
        </div>

        <div className="inicio__cartao">
          <span className="inicio__cartao-icone" aria-hidden="true">
            <Icone nome="mapa" tamanho={20} />
          </span>
          <div>
            <p className="inicio__cartao-titulo">{loja.endereco.rua}</p>
            <StatusLoja className="inicio__status" />
          </div>
        </div>
      </div>
    </section>
  );
}
