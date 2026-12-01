import { useEffect, useState } from 'react';
import { linkWhatsapp } from '../data/links.js';
import { Icone } from './Icone.jsx';

// Botão flutuante: aparece depois que o visitante passa do início da página.
export function BotaoWhatsapp() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const aoRolar = () => setVisivel(scrollY > innerHeight * 0.6);
    aoRolar();
    addEventListener('scroll', aoRolar, { passive: true });
    return () => removeEventListener('scroll', aoRolar);
  }, []);

  return (
    <a
      className={`zap${visivel ? ' zap--visivel' : ''}`}
      href={linkWhatsapp()}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
    >
      <Icone nome="whatsapp" tamanho={30} />
      <span className="zap__dica" aria-hidden="true">
        Fale conosco
      </span>
    </a>
  );
}
