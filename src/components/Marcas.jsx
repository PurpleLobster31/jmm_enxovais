import { marcas } from '../data/loja.js';
import { imagem } from '../lib/imagens.js';

const Marca = ({ m }) =>
  m.logo ? (
    <img src={imagem(m.logo)} alt={m.nome} loading="lazy" />
  ) : (
    <span className="marcas__nome">{m.nome}</span>
  );

// Faixa que desliza devagar. A segunda cópia (escondida de leitores de tela) fecha o laço da animação;
// com movimento reduzido, só a primeira aparece, centralizada.
export function Marcas() {
  return (
    <section id="marcas" className="secao secao--compacta">
      <div className="container">
        <header className="secao__cabeca" data-revelar>
          <p className="sobretitulo">Marcas</p>
          <h2>Trabalhamos com quem entende de enxoval</h2>
          <p className="secao__apoio">Algumas das marcas mais conhecidas que você encontra na loja, entre muitas outras.</p>
        </header>
      </div>
      <div className="marcas" data-revelar>
        <div className="marcas__trilho">
          <ul className="marcas__lista">
            {marcas.map((m) => (
              <li key={m.nome}>
                <Marca m={m} />
              </li>
            ))}
          </ul>
          <ul className="marcas__lista marcas__lista--copia" aria-hidden="true">
            {marcas.map((m) => (
              <li key={m.nome}>
                <Marca m={m} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
