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

// Marcas em destaque (as mais conhecidas); a loja trabalha com outras também.
// Marcas sem arquivo de logo aparecem pelo nome.
export const marcas = [
  { nome: 'Camesa', logo: 'marca-camesa.webp' },
  { nome: 'Jolitex Ternille', logo: 'marca-jolitex.webp' },
  { nome: 'Döhler', logo: 'marca-dohler.webp' },
  { nome: 'Lavive', logo: 'marca-lavive.webp' },
  { nome: 'Toalhas Atlântica', logo: 'marca-atlantica.webp' },
  { nome: 'Filato Home', logo: 'marca-filato.webp' },
  { nome: 'Benevides e Bertato', logo: 'marca-benevides-bertato.webp' },
  { nome: 'M&C Cortinas', logo: 'marca-mc-cortinas.svg' },
  { nome: 'Love4Home', logo: 'marca-love4home.webp' },
  { nome: 'Sultan', logo: 'marca-sultan.webp' },
  { nome: 'Teka', logo: 'marca-teka.webp' },
  { nome: 'Andreza', logo: 'marca-andreza.webp' },
  { nome: 'Oásis', logo: 'marca-oasis.webp' },
  { nome: 'Lancer', logo: 'marca-lancer.webp' },
  { nome: 'Kacyumara', logo: 'marca-kacyumara.webp' },
  { nome: 'Dianneli', logo: 'marca-dianneli.webp' },
  { nome: 'Buettner', logo: 'marca-buettner.webp' },
  { nome: 'Beka', logo: 'marca-beka.webp' },
];
