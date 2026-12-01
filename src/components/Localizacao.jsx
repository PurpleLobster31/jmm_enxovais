import { loja } from '../data/loja.js';
import { bairroCidade, enderecoCompleto, linkMapa, linkRota } from '../data/links.js';
import { useMontado } from '../hooks/useMontado.js';
import { diaDeHoje, turnoIncluiDia } from '../lib/horario.js';
import { Icone } from './Icone.jsx';
import { StatusLoja } from './StatusLoja.jsx';

export function Localizacao() {
  const montado = useMontado();
  const hoje = montado ? diaDeHoje() : null;

  return (
    <section id="localizacao" className="secao secao--creme">
      <div className="container localizacao">
        <div className="localizacao__info" data-revelar>
          <p className="sobretitulo">Visite a loja</p>
          <h2>Onde estamos</h2>

          <div className="info-bloco">
            <span className="info-bloco__icone" aria-hidden="true">
              <Icone nome="mapa" />
            </span>
            <address>
              <strong>{loja.endereco.rua}</strong>
              <br />
              {bairroCidade}
              <br />
              CEP {loja.endereco.cep}
            </address>
          </div>

          <div className="info-bloco">
            <span className="info-bloco__icone" aria-hidden="true">
              <Icone nome="relogio" />
            </span>
            <div className="info-bloco__corpo">
              <h3>Horário de funcionamento</h3>
              <dl className="horarios">
                {loja.horarios.map((h) => {
                  const ehHoje = hoje !== null && turnoIncluiDia(h, hoje);
                  return (
                    <div key={h.dias} className={ehHoje ? 'horarios--hoje' : undefined}>
                      <dt>
                        {h.dias}
                        {ehHoje && <span className="etiqueta">hoje</span>}
                      </dt>
                      <dd>
                        {h.abre} às {h.fecha}
                      </dd>
                    </div>
                  );
                })}
              </dl>
              <StatusLoja />
            </div>
          </div>

          <a className="botao" href={linkRota} target="_blank" rel="noopener">
            Como chegar
            <Icone nome="seta" tamanho={18} />
          </a>
        </div>

        <div className="mapa" data-revelar>
          <iframe
            src={linkMapa}
            title={`Mapa: ${enderecoCompleto}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
