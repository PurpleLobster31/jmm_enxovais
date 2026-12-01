import { loja } from '../data/loja.js';
import { useMontado } from '../hooks/useMontado.js';
import { situacaoDaLoja } from '../lib/horario.js';

// "Aberto agora" / "Fechado · abre amanhã às 08:00". Só aparece no navegador, pois depende do relógio.
export function StatusLoja({ className = '' }) {
  const montado = useMontado();
  if (!montado) return null;
  const { aberto, texto } = situacaoDaLoja(loja.horarios);
  return (
    <p className={`status ${aberto ? 'status--aberto' : 'status--fechado'} ${className}`}>
      <span className="status__ponto" aria-hidden="true" />
      {texto}
    </p>
  );
}
