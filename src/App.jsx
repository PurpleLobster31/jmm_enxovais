import { BotaoWhatsapp } from './components/BotaoWhatsapp.jsx';
import { Categorias } from './components/Categorias.jsx';
import { Contato } from './components/Contato.jsx';
import { Galeria } from './components/Galeria.jsx';
import { Inicio } from './components/Inicio.jsx';
import { Localizacao } from './components/Localizacao.jsx';
import { Marcas } from './components/Marcas.jsx';
import { Rodape } from './components/Rodape.jsx';
import { Sobre } from './components/Sobre.jsx';
import { Topo } from './components/Topo.jsx';
import { useRevelar } from './hooks/useRevelar.js';

export function App() {
  useRevelar();

  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Topo />
      <main id="conteudo">
        <Inicio />
        <Categorias />
        <Sobre />
        <Galeria />
        <Marcas />
        <Localizacao />
        <Contato />
      </main>
      <Rodape />
      <BotaoWhatsapp />
    </>
  );
}
