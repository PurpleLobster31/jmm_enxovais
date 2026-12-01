// Dados da loja. Para atualizar o site, edite este arquivo e rode `npm run build`.
export const loja = {
  nome: 'JMM Enxovais',
  desde: 2015,
  url: 'https://jmmenxovais.com.br',
  endereco: {
    rua: 'Rua Bresser, 1281',
    bairro: 'Brás',
    cidade: 'São Paulo',
    uf: 'SP',
    cep: '03053-000',
  },
  whatsapp: {
    numero: '551126926532', // somente dígitos, com DDI e DDD
    exibicao: '(11) 2692-6532',
    mensagem: 'Olá! Vim pelo site e gostaria de uma informação.',
  },
  instagram: 'jmm_enxovais',
  horarios: [
    { dias: 'Segunda a sexta', abre: '08:00', fecha: '17:00', schema: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { dias: 'Sábado', abre: '08:00', fecha: '13:30', schema: ['Saturday'] },
  ],
};

// `imagem` é o nome do arquivo em src/assets/images/
export const categorias = [
  { nome: 'Cama', texto: 'Para noites mais aconchegantes.', imagem: 'categoria-cama.webp' },
  { nome: 'Mesa', texto: 'Para receber bem em casa.', imagem: 'categoria-mesa.webp' },
  { nome: 'Banho', texto: 'Para o conforto de todos os dias.', imagem: 'categoria-banho.webp' },
  { nome: 'Infantil', texto: 'Cor e carinho para os pequenos.', imagem: 'categoria-infantil.webp' },
  { nome: 'Utensílios', texto: 'Para a cozinha e o dia a dia.', imagem: 'categoria-utensilios.webp' },
];

export const galeria = [
  { imagem: 'galeria-manta-flora.webp', alt: 'Manta estampada em tons de vermelho sobre cama de casal' },
  { imagem: 'galeria-toalha-redonda.webp', alt: 'Toalha de mesa redonda bege em mesa posta' },
  { imagem: 'galeria-pano-renda.webp', alt: 'Pano de prato branco com barrado decorado' },
  { imagem: 'galeria-manta-infantil.webp', alt: 'Manta infantil azul com estampa de sol e estrelas' },
  { imagem: 'galeria-toalha-tulipa.webp', alt: 'Toalha de mesa branca de renda com tulipas' },
  { imagem: 'galeria-toalhas-azuis.webp', alt: 'Pilha de panos brancos com detalhe xadrez azul' },
  { imagem: 'galeria-capa-travesseiro.webp', alt: 'Travesseiros com capa impermeável' },
  { imagem: 'galeria-toalha-infantil.webp', alt: 'Toalha infantil azul com estampa de personagem' },
];

// Marcas sem arquivo de logo aparecem pelo nome.
export const marcas = [
  { nome: 'Camesa', logo: 'marca-camesa.webp' },
  { nome: 'Jolitex Ternille', logo: 'marca-jolitex.webp' },
  { nome: 'Döhler' },
  { nome: 'Lavive' },
  { nome: 'Toalhas Atlântica' },
];
