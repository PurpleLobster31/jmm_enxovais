import { loja } from '../data/loja.js';
import { enderecoCompleto, linkInstagram, linkWhatsapp } from '../data/links.js';
import { useMontado } from '../hooks/useMontado.js';
import { imagem } from '../lib/imagens.js';
import { SECOES } from './Topo.jsx';

export function Rodape() {
  const montado = useMontado();
  // O ano do build vale até o navegador assumir; depois, o ano atual.
  const ano = montado ? new Date().getFullYear() : __ANO_BUILD__;

  return (
    <footer className="rodape">
      <div className="container rodape__grade">
        <div className="rodape__marca">
          <img src={imagem('logo.webp')} alt="JMM Enxovais" width="600" height="194" loading="lazy" />
          <p>Cama, mesa, banho, infantil e utensílios no Brás desde {loja.desde}.</p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="rodape__titulo">Navegue</h2>
          <ul>
            {SECOES.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.nome}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="rodape__titulo">Contato</h2>
          <ul>
            <li>
              <a href={linkWhatsapp()} target="_blank" rel="noopener">
                WhatsApp {loja.whatsapp.exibicao}
              </a>
            </li>
            <li>
              <a href={linkInstagram} target="_blank" rel="noopener">
                Instagram @{loja.instagram}
              </a>
            </li>
            <li>{enderecoCompleto}</li>
          </ul>
        </div>
      </div>
      <div className="container rodape__base">
        <p>© {ano} JMM Enxovais</p>
      </div>
    </footer>
  );
}
