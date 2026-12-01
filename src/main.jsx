import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/outfit';
import '@fontsource-variable/nunito';
import './styles/main.css';
import { App } from './App.jsx';

const raiz = document.getElementById('raiz');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// No build, o HTML já vem pronto (pré-renderizado) e o React só "assume" a página.
// No `npm run dev`, a raiz chega vazia e o React desenha tudo.
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
