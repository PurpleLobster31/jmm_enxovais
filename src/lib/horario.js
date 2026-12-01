// Calcula se a loja está aberta agora, no fuso de São Paulo, a partir de loja.horarios.
const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

const minutos = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

function agoraEmSaoPaulo(data = new Date()) {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Sao_Paulo',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(data);
  const valor = (tipo) => partes.find((p) => p.type === tipo).value;
  return { dia: DIAS.indexOf(valor('weekday')), min: Number(valor('hour')) * 60 + Number(valor('minute')) };
}

const turnoDoDia = (horarios, dia) => horarios.find((h) => h.schema.includes(DIAS[dia]));

/** Dia da semana (0 = domingo) em São Paulo. */
export const diaDeHoje = () => agoraEmSaoPaulo().dia;

/** Retorna { aberto, texto }, ex.: { aberto: true, texto: 'Aberto agora · fecha às 17:00' }. */
export function situacaoDaLoja(horarios, data) {
  const { dia, min } = agoraEmSaoPaulo(data);
  const hoje = turnoDoDia(horarios, dia);

  if (hoje && min >= minutos(hoje.abre) && min < minutos(hoje.fecha)) {
    return { aberto: true, texto: `Aberto agora · fecha às ${hoje.fecha}` };
  }
  if (hoje && min < minutos(hoje.abre)) {
    return { aberto: false, texto: `Fechado · abre hoje às ${hoje.abre}` };
  }
  for (let i = 1; i <= 7; i++) {
    const proximoDia = (dia + i) % 7;
    const turno = turnoDoDia(horarios, proximoDia);
    if (turno) {
      const quando = i === 1 ? 'amanhã' : NOMES[proximoDia];
      return { aberto: false, texto: `Fechado · abre ${quando} às ${turno.abre}` };
    }
  }
  return { aberto: false, texto: 'Fechado' };
}

/** Se o turno (item de loja.horarios) inclui o dia informado. */
export const turnoIncluiDia = (turno, dia) => turno.schema.includes(DIAS[dia]);
