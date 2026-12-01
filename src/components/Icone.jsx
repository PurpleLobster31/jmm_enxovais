// Ícones em SVG embutido (traço), herdando a cor do texto.
const caminhos = {
  whatsapp: (
    <>
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2.2-1-1 1c-1.2-.5-2.3-1.6-2.8-2.8l1-1-1-2.2Z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
  mapa: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </>
  ),
  relogio: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  seta: <path d="M5 12h14m-5-5 5 5-5 5" />,
  esquerda: <path d="m15 5-7 7 7 7" />,
  direita: <path d="m9 5 7 7-7 7" />,
  fechar: <path d="M6 6l12 12M18 6 6 18" />,
  coracao: (
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
  ),
  casa: (
    <>
      <path d="M4 11.5 12 4.5l8 7" />
      <path d="M6 10v9.5h12V10" />
    </>
  ),
  selo: (
    <>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="m9 14.3-1.5 6.2L12 18l4.5 2.5-1.5-6.2" />
    </>
  ),
};

export function Icone({ nome, tamanho = 22, className }) {
  return (
    <svg
      className={className}
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {caminhos[nome]}
    </svg>
  );
}
