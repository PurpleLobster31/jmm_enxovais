// Usado só no build (build/prerender.js): gera o HTML da página para que o conteúdo
// apareça sem esperar o JavaScript e seja lido por buscadores.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
