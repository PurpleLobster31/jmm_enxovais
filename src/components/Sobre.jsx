import { loja, marcas } from '../data/loja.js';
import { imagem } from '../lib/imagens.js';
import { Icone } from './Icone.jsx';

export function Sobre() {
  const destaques = [
    { icone: 'casa', titulo: `Desde ${loja.desde}`, texto: 'Na Rua Bresser, no coração do Brás.' },
    { icone: 'coracao', titulo: 'Atendimento acolhedor', texto: 'Atenção para ajudar você a escolher.' },
    { icone: 'selo', titulo: `${marcas.length} marcas`, texto: 'Fabricantes conhecidos e de confiança.' },
  ];

  return (
    <section id="sobre" className="secao secao--creme">
      <div className="container sobre">
        <div className="sobre__foto" data-revelar>
          <img src={imagem('sobre.webp')} alt="" loading="lazy" />
        </div>
        <div className="sobre__texto" data-revelar>
          <p className="sobretitulo">Sobre a loja</p>
          <h2>Uma loja de bairro, feita de cuidado</h2>
          <p>A JMM Enxovais existe desde {loja.desde}, na Rua Bresser, no Brás.</p>
          <p>
            O nosso diferencial sempre foi o <strong>acolhimento e a atenção no atendimento</strong>. Venha conhecer os
            produtos de perto e conte com a gente para escolher.
          </p>
          <ul className="destaques">
            {destaques.map((d) => (
              <li key={d.titulo}>
                <span className="destaques__icone" aria-hidden="true">
                  <Icone nome={d.icone} />
                </span>
                <span>
                  <strong>{d.titulo}</strong>
                  {d.texto}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
