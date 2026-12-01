import { loja } from '../data/loja.js';
import { linkInstagram, linkWhatsapp } from '../data/links.js';
import { Icone } from './Icone.jsx';

export function Contato() {
  return (
    <section id="contato" className="secao contato">
      <div className="container">
        <div className="contato__caixa" data-revelar>
          <h2>Fale com a gente</h2>
          <p>Tire dúvidas pelo WhatsApp ou acompanhe as novidades no Instagram.</p>
          <div className="botoes">
            <a className="botao botao--claro" href={linkWhatsapp()} target="_blank" rel="noopener">
              <Icone nome="whatsapp" tamanho={20} />
              WhatsApp {loja.whatsapp.exibicao}
            </a>
            <a className="botao botao--vazado-claro" href={linkInstagram} target="_blank" rel="noopener">
              <Icone nome="instagram" tamanho={20} />@{loja.instagram}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
